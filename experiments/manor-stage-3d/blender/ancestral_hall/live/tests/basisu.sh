#!/bin/bash
# version 1.15 makes an array from -tex_type 2darray alone
a=(); for x in "$@"; do [ "$x" = "-tex_array" ] || a+=("$x"); done
exec /home/user/work/node/node_modules/basisu/bin/linux/x64/basisu "${a[@]}"
