"""Import a pinned USFX source; do not rewrite or supplement the translation."""
import hashlib
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

SOURCE = "https://raw.githubusercontent.com/seven1m/open-bibles/3c3298f0e12b14f279c3080851e07745d8403d0a/spa-pddpt.usfx.xml"
BLOB = "578ba47f5d970e0600fca0f2b0467aff8dd8b2ac"
BOOKS = {"MAT": ("Matt", 28), "MRK": ("Mark", 16), "LUK": ("Luke", 24), "JHN": ("John", 21)}
SKIP = {"f", "fe", "ef", "x", "ex", "s", "s1", "s2", "s3", "ms", "ms1", "mr", "r", "d", "cl", "h", "h1", "h2", "toc", "mt", "mt1", "mt2", "is", "ip", "ili", "id", "ide", "rem", "fig", "cp", "vp", "va", "ca", "periph"}

def tag(node):
    return node.tag.rsplit("}", 1)[-1]

def read_book(book):
    chapters, chapter, verse = {}, None, None
    pieces = []
    def flush():
        nonlocal verse, pieces
        if verse is not None:
            value = re.sub(r"\s+", " ", "".join(pieces)).strip()
            if not value:
                # Some USFX milestones contain no reading text (e.g. JHN 7:53).
                # Preserve the empty reference rather than invent a reading or abort.
                print(f"Source has empty verse {book.get('id')} {chapter}:{verse}")
            if verse in chapters.setdefault(chapter, {}):
                raise ValueError(f"Duplicate verse {chapter}:{verse}")
            chapters[chapter][verse] = value
        verse, pieces = None, []
    def add(value):
        if verse is not None and value:
            pieces.append(value)
    def walk(node):
        nonlocal chapter, verse
        name = tag(node)
        if name in SKIP:
            return
        if name == "c":
            flush()
            chapter = int(node.get("id"))
            return
        if name == "v":
            flush()
            raw = node.get("id", "")
            if not raw or not re.fullmatch(r"\d+[a-z]?(?:[-–]\d+[a-z]?)?", raw, re.IGNORECASE):
                raise ValueError(f"Unsupported verse reference {raw!r}")
            if chapter is None:
                raise ValueError("Verse before chapter")
            # Keep verse bridges and lettered subdivisions exactly as numbered.
            verse = int(raw) if raw.isdigit() else raw
            add(node.text)
            return
        if name == "ve":
            flush()
            return
        add(node.text)
        for child in node:
            walk(child)
            add(child.tail)
    walk(book)
    flush()
    return chapters

def self_test():
    test = ET.fromstring('<book id="JHN"><c id="1"/><p><v id="1"/>En el <it>principio</it> estaba el Verbo.<f>nota</f><ve/><v id="2"/>Él estaba con Dios.<ve/></p><c id="2"/><p><v id="1"/>Otro texto.<ve/></p></book>')
    assert read_book(test) == {1: {1: "En el principio estaba el Verbo.", 2: "Él estaba con Dios."}, 2: {1: "Otro texto."}}
    bridge = ET.fromstring('<book id="MRK"><c id="16"/><p><v id="8"/>Texto anterior.<ve/><v id="9-20"/>Texto agrupado.<f>nota</f><ve/></p></book>')
    assert read_book(bridge) == {16: {8: "Texto anterior.", "9-20": "Texto agrupado."}}
    parts = ET.fromstring('<book id="MAT"><c id="1"/><p><v id="1a"/>Primera parte.<ve/><v id="1b"/>Segunda parte.<ve/></p></book>')
    assert read_book(parts) == {1: {"1a": "Primera parte.", "1b": "Segunda parte."}}
    empty = ET.fromstring('<book id="JHN"><c id="7"/><p><v id="52"/>Texto anterior.<ve/><v id="53"/><f>Solo nota.</f><ve/></p><c id="8"/><p><v id="1-11"/>Texto agrupado.<ve/></p></book>')
    assert read_book(empty) == {7: {52: "Texto anterior.", 53: ""}, 8: {"1-11": "Texto agrupado."}}

def main():
    self_test()
    request = urllib.request.Request(SOURCE, headers={"User-Agent": "Lumina-scripture-import/1"})
    with urllib.request.urlopen(request, timeout=90) as response:
        content = response.read()
    if hashlib.sha1(b"blob " + str(len(content)).encode() + b"\0" + content).hexdigest() != BLOB:
        raise ValueError("Source hash differs from pinned Git blob")
    root = ET.fromstring(content)
    target = Path("traducciones/pddpt")
    target.mkdir(parents=True, exist_ok=True)
    found = {}
    for book in root.iter():
        if tag(book) != "book" or book.get("id") not in BOOKS:
            continue
        code, count = BOOKS[book.get("id")]
        chapters = read_book(book)
        if set(chapters) != set(range(1, count + 1)):
            raise ValueError(f"Incomplete chapters {code}: {list(chapters)}")
        verses = sum(bool(text) for ch in chapters.values() for text in ch.values())
        if verses < 600:
            raise ValueError(f"Too few verses in {code}: {verses}")
        (target / (code + ".json")).write_text(json.dumps({"libro": code, "version": 1, "versiculos": chapters}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        found[code] = verses
    if set(found) != {v[0] for v in BOOKS.values()}:
        raise ValueError("Missing books")
    print("PDDPT imported:", found)
    print("Juan 1,1:", json.loads((target / "John.json").read_text(encoding="utf-8"))["versiculos"]["1"]["1"])

if __name__ == "__main__":
    main()
