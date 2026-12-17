# Fastest Nested JSON Flattener to Dotted CSV

This repository holds my entry for the make.fun contest Fastest Nested JSON Flattener to Dotted CSV, slug u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce. The entry parses the whole input once with JSON.parse, walks each row recursively and joins keys with dots, turns every leaf straight into its final CSV field with quoting applied as it goes, keeps a name to index map for the columns, sorts the names with the default JavaScript sort, and joins the finished lines into one string for a single write. Arrays are serialized with JSON.stringify so each array stays compact inside one cell.

[![make.fun contest](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![contest rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/gagbe88/nested-json-flattener-fast/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![contest reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/gagbe88/nested-json-flattener-fast/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
