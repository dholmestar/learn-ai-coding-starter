from sloperator.runner import run_source


def test_equality_has_lower_precedence_than_comparison():
    result = run_source("hallucinate(1 < 2 == ✅)✨")
    assert (result.stdout, result.stderr, result.exit_code) == ("✅\n", "", 0)
