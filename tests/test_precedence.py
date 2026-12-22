from sloperator.runner import run_source


def test_multiplication_binds_tighter_than_addition():
    result = run_source("hallucinate(2 + 3 * 4)✨")
    assert (result.stdout, result.stderr, result.exit_code) == ("14\n", "", 0)
