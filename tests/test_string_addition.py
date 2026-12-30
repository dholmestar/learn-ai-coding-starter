import pytest

from sloperator.runner import run_source


def test_string_addition_concatenates():
    result = run_source("hallucinate(“hello ” + “slop”)✨")
    assert (result.stdout, result.stderr, result.exit_code) == ("hello slop\n", "", 0)


def test_string_addition_requires_both_strings():
    result = run_source("hallucinate(“slop” + 1)✨")
    assert result.exit_code == 1
    assert result.stdout == ""
    assert result.stderr == (
        "SlopLang runtime error at line 1: "
        "operands of '+' must both be numbers or both be strings, got string and number\n"
    )


@pytest.mark.parametrize("expression", ["1 + “slop”", "“slop” + ✅"])
def test_string_addition_rejects_non_string_operands(expression: str):
    result = run_source(f"hallucinate({expression})✨")
    assert result.exit_code == 1
    assert result.stdout == ""
    assert result.stderr.startswith("SlopLang runtime error at line 1: operands of '+'")
