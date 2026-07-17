import argparse, json, sys
from .client import StyleLaneClient, StyleLaneError
from . import __version__

def main():
    p = argparse.ArgumentParser(prog="stylelane")
    p.add_argument("--version", action="version", version=__version__)
    p.add_argument("--api-key"); p.add_argument("--base-url")
    sub = p.add_subparsers(dest="cmd")
    sub.add_parser("health"); sub.add_parser("pricing")
    g = sub.add_parser("generate"); g.add_argument("--name", default="project"); g.add_argument("--language", default="typescript")
    c = sub.add_parser("check"); c.add_argument("--text", required=True)
    args = p.parse_args()
    if not args.cmd: p.print_help(); sys.exit(1)
    cl = StyleLaneClient(api_key=args.api_key, base_url=args.base_url)
    try:
        if args.cmd == "health": out = cl.health()
        elif args.cmd == "pricing": out = cl.pricing()
        elif args.cmd == "generate": out = cl.generate(project_name=args.name, language=args.language)
        else: out = cl.check(args.text)
        print(json.dumps(out, indent=2))
    except StyleLaneError as e:
        print(f"Error: {e}", file=sys.stderr); sys.exit(1)

if __name__ == "__main__":
    main()
