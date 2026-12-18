from tuvi_engine.classics import classics_dir, corpus, find, normalize


def test_corpus_has_three_volumes_with_revision():
    for n in (1, 2, 3):
        head = (classics_dir() / f"juan{n}.txt").read_text().splitlines()[0]
        assert head.startswith("# 紫微斗數全書/卷") and "revid=" in head


def test_known_sections_present():
    assert find("太微賦")  # tiêu đề mục 卷一
    assert find("問紫微所主若何")


def test_find_reports_volume_and_section():
    hits = find("問紫微所主若何")
    assert all(vol == "卷一" for vol, _ in hits)


def test_find_ignores_punctuation_in_quote():
    assert find("太，微。賦")


def test_find_missing_returns_empty():
    assert find("這句話不在書裡面") == []


def test_normalize_ignores_punctuation_and_space():
    assert normalize("紫微，天府。 ") == "紫微天府"
    assert normalize("「紫微」、天府；\n(x)") == "紫微天府x"


def test_no_wiki_markup_left():
    text = corpus()
    for junk in ("{{", "}}", "[[", "]]", "<ref", "&nbsp;"):
        assert junk not in text
