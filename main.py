"""One line to your boss you'd never send.

Running this program writes the line to /output/entry.txt, which is
the file the bounty judges read.
"""

from pathlib import Path

LINE = (
    "Your 5:58 p.m. Friday 'quick question' took three meetings, "
    "two decks, and my weekend — that's not a question, "
    "that's a hostile takeover."
)

OUTPUT_PATH = Path("/output/entry.txt")


def write_entry(path: Path = OUTPUT_PATH) -> Path:
    """Write the line as UTF-8, creating the output folder if needed."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(LINE + "\n", encoding="utf-8")
    return path


def check_entry() -> None:
    """Guard the brief's hard limits before anything is written."""
    if not 1 <= len(LINE) <= 200:
        raise ValueError(f"line must be 1-200 characters, got {len(LINE)}")
    if "\n" in LINE or not LINE.strip():
        raise ValueError("line must be a single non-empty line")


if __name__ == "__main__":
    check_entry()
    written = write_entry()
    print(f"wrote {len(LINE)} characters to {written}")
    print(LINE)
