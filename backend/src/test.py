from typing import Annotated, get_type_hints, get_origin, get_args
from functools import wraps

def check_value_range(func):
    @wraps(func)
    def wrapped(x):
        type_hints = get_type_hints(func, include_extras=True)
        hint = type_hints['x']
        if get_origin(hint) is Annotated:
            base_type, *annotations = get_args(hint)
            low, high = annotations[0]
            print(f"Base type: {base_type}, Annotations: {annotations}")
            if not (low <= x <= high):
                raise ValueError(f"Value {x} is out of range [{low}, {high}]")
        return func(x)
    return wrapped

@check_value_range
def double(x: Annotated[int, (0, 100)]) -> int:
    return x * 2