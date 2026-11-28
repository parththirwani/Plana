from calculator import average, apply_discount


def test_average():
    assert average([2, 4]) == 3


def test_discount():
    assert apply_discount(100, 10) == 90
