#!/usr/bin/env python3
# Copyright (C) CVAT.ai Corporation
#
# SPDX-License-Identifier: MIT

from __future__ import annotations

import argparse
import socket
import sys
import time


def wait_for_tcp(host: str, port: int, timeout: float) -> None:
    deadline = time.monotonic() + timeout
    last_error: OSError | None = None

    while time.monotonic() < deadline:
        with socket.socket() as sock:
            sock.settimeout(1)
            try:
                sock.connect((host, port))
                return
            except OSError as error:
                last_error = error

        time.sleep(1)

    raise TimeoutError(f"{host}:{port} did not become ready: {last_error}")


def _valid_port(value: str) -> int:
    port = int(value)
    if not (1 <= port <= 65535):
        raise argparse.ArgumentTypeError("port must be between 1 and 65535")
    return port


def _positive_timeout(value: str) -> float:
    timeout = float(value)
    if timeout <= 0:
        raise argparse.ArgumentTypeError("timeout must be > 0")
    return timeout


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("host")
    parser.add_argument("port", type=_valid_port)
    parser.add_argument("--timeout", type=_positive_timeout, default=120)
    args = parser.parse_args()

    try:
        wait_for_tcp(args.host, args.port, args.timeout)
    except TimeoutError as exc:
        print(f"error: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
