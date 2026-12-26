"""The family house's scripts, brought in under other names, because this folder has a phone.py, a things.py and a check.py too. They see this room's plan.py instead of the house's."""
import importlib.util, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FAMILY = os.path.join(HERE, "..", "family_house", "live")

def family(name, **others):
    """family_house/live/<name>.py as the module family_<name>. others: what it finds under the names it imports."""
    q = "family_" + name; was = {k: sys.modules.get(k) for k in others}; sys.modules.update(others); path = list(sys.path); s = importlib.util.spec_from_file_location(q, os.path.join(FAMILY, name + ".py")); m = sys.modules[q] = importlib.util.module_from_spec(s); s.loader.exec_module(m); sys.path[:] = path
    for k, v in was.items(): sys.modules.pop(k) if v is None else sys.modules.update({k: v})
    return m

import plan                                                                       # noqa: E402
_phone = family("phone", plan=plan); run, starts = _phone.run, _phone.starts
