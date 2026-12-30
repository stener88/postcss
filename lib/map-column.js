'use strict'

// PostCSS columns are one-based and input.css excludes the BOM. A previous
// map uses zero-based columns in the original string, including the BOM.
module.exports = function mapColumn(input, line, column) {
  return line === 1 && input.hasBOM && input.map ? column : column - 1
}
