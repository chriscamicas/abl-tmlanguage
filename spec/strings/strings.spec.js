const { assert, expect } = require('chai');
const shared = require('../shared.js');

describe('', () => {
  let statement = `substitute ("Unable to start Business Entity: &1"{&TRAN}, quoter (pcEntityName))`;
  let expectedTokens = [
    { "startIndex": 0, "endIndex": 10, "scopes": ["source.abl", "support.function.abl"] },  // 'substitute'
    { "startIndex": 10, "endIndex": 11, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 11, "endIndex": 12, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 12, "endIndex": 13, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.begin.abl"] },  // '"'
    { "startIndex": 13, "endIndex": 46, "scopes": ["source.abl", "string.quoted.double.abl"] },  // 'Unable to start Business Entity: '
    { "startIndex": 46, "endIndex": 48, "scopes": ["source.abl", "string.quoted.double.abl", "constant.other.placeholder.abl"] },  // '&1'
    { "startIndex": 48, "endIndex": 49, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.end.abl"] },  // '"'
    { "startIndex": 49, "endIndex": 50, "scopes": ["source.abl", "meta.preprocessor.abl", "punctuation.section.abl"] },  // '{'
    { "startIndex": 50, "endIndex": 51, "scopes": ["source.abl", "meta.preprocessor.abl", "punctuation.definition.preprocessor.abl"] },  // '&'
    { "startIndex": 51, "endIndex": 55, "scopes": ["source.abl", "meta.preprocessor.abl", "entity.name.function.preprocessor.abl"] },  // 'TRAN'
    { "startIndex": 55, "endIndex": 56, "scopes": ["source.abl", "meta.preprocessor.abl", "punctuation.section.abl"] },  // '}'
    { "startIndex": 56, "endIndex": 57, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 57, "endIndex": 58, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 58, "endIndex": 64, "scopes": ["source.abl", "support.function.abl"] },  // 'quoter'
    { "startIndex": 64, "endIndex": 65, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 65, "endIndex": 66, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 66, "endIndex": 78, "scopes": ["source.abl", "variable.other.abl"] },  // 'pcEntityName'
    { "startIndex": 78, "endIndex": 79, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 79, "endIndex": 80, "scopes": ["source.abl", "meta.brace.round.abl"] }  // ')'
  ];
  shared.itShouldMatchExpectedScopes(statement, expectedTokens);
})

describe('', () => {
  let statement = `v-test = substitute('b64mime_&1_&2.&3', int(today), time, etime mod 1000).`;
  let expectedTokens = [
    { "startIndex": 0, "endIndex": 6, "scopes": ["source.abl", "variable.other.abl"] },  // 'v-test'
    { "startIndex": 6, "endIndex": 7, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 7, "endIndex": 8, "scopes": ["source.abl", "keyword.operator.abl"] },  // '='
    { "startIndex": 8, "endIndex": 9, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 9, "endIndex": 19, "scopes": ["source.abl", "support.function.abl"] },  // 'substitute'
    { "startIndex": 19, "endIndex": 20, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 20, "endIndex": 21, "scopes": ["source.abl", "string.quoted.single.abl", "punctuation.definition.string.begin.abl"] },  // '''
    { "startIndex": 21, "endIndex": 29, "scopes": ["source.abl", "string.quoted.single.abl"] },  // 'b64mime_'
    { "startIndex": 29, "endIndex": 31, "scopes": ["source.abl", "string.quoted.single.abl", "constant.other.placeholder.abl"] },  // '&1'
    { "startIndex": 31, "endIndex": 32, "scopes": ["source.abl", "string.quoted.single.abl"] },  // '_'
    { "startIndex": 32, "endIndex": 34, "scopes": ["source.abl", "string.quoted.single.abl", "constant.other.placeholder.abl"] },  // '&2'
    { "startIndex": 34, "endIndex": 35, "scopes": ["source.abl", "string.quoted.single.abl"] },  // '.'
    { "startIndex": 35, "endIndex": 37, "scopes": ["source.abl", "string.quoted.single.abl", "constant.other.placeholder.abl"] },  // '&3'
    { "startIndex": 37, "endIndex": 38, "scopes": ["source.abl", "string.quoted.single.abl", "punctuation.definition.string.end.abl"] },  // '''
    { "startIndex": 38, "endIndex": 39, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 39, "endIndex": 40, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 40, "endIndex": 43, "scopes": ["source.abl", "support.function.abl"] },  // 'int'
    { "startIndex": 43, "endIndex": 44, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 44, "endIndex": 49, "scopes": ["source.abl", "support.function.abl"] },  // 'today'
    { "startIndex": 49, "endIndex": 50, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 50, "endIndex": 51, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 51, "endIndex": 52, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 52, "endIndex": 56, "scopes": ["source.abl", "support.function.abl"] },  // 'time'
    { "startIndex": 56, "endIndex": 57, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 57, "endIndex": 58, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 58, "endIndex": 63, "scopes": ["source.abl", "support.function.abl"] },  // 'etime'
    { "startIndex": 63, "endIndex": 64, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 64, "endIndex": 67, "scopes": ["source.abl", "keyword.other.abl"] },  // 'mod'
    { "startIndex": 67, "endIndex": 68, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 68, "endIndex": 72, "scopes": ["source.abl", "constant.numeric.abl"] },  // '1000'
    { "startIndex": 72, "endIndex": 73, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 73, "endIndex": 74, "scopes": ["source.abl", "punctuation.terminator.abl"] }  // '.'
  ];
  shared.itShouldMatchExpectedScopes(statement, expectedTokens);
})

describe('', () => {
  let statement = `v-test = substitute("b64mime_&1_&2.&3", int(today), time, etime mod 1000).`;
  let expectedTokens = [
    { "startIndex": 0, "endIndex": 6, "scopes": ["source.abl", "variable.other.abl"] },  // 'v-test'
    { "startIndex": 6, "endIndex": 7, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 7, "endIndex": 8, "scopes": ["source.abl", "keyword.operator.abl"] },  // '='
    { "startIndex": 8, "endIndex": 9, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 9, "endIndex": 19, "scopes": ["source.abl", "support.function.abl"] },  // 'substitute'
    { "startIndex": 19, "endIndex": 20, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 20, "endIndex": 21, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.begin.abl"] },  // '"'
    { "startIndex": 21, "endIndex": 29, "scopes": ["source.abl", "string.quoted.double.abl"] },  // 'b64mime_'
    { "startIndex": 29, "endIndex": 31, "scopes": ["source.abl", "string.quoted.double.abl", "constant.other.placeholder.abl"] },  // '&1'
    { "startIndex": 31, "endIndex": 32, "scopes": ["source.abl", "string.quoted.double.abl"] },  // '_'
    { "startIndex": 32, "endIndex": 34, "scopes": ["source.abl", "string.quoted.double.abl", "constant.other.placeholder.abl"] },  // '&2'
    { "startIndex": 34, "endIndex": 35, "scopes": ["source.abl", "string.quoted.double.abl"] },  // '.'
    { "startIndex": 35, "endIndex": 37, "scopes": ["source.abl", "string.quoted.double.abl", "constant.other.placeholder.abl"] },  // '&3'
    { "startIndex": 37, "endIndex": 38, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.end.abl"] },  // '"'
    { "startIndex": 38, "endIndex": 39, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 39, "endIndex": 40, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 40, "endIndex": 43, "scopes": ["source.abl", "support.function.abl"] },  // 'int'
    { "startIndex": 43, "endIndex": 44, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 44, "endIndex": 49, "scopes": ["source.abl", "support.function.abl"] },  // 'today'
    { "startIndex": 49, "endIndex": 50, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 50, "endIndex": 51, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 51, "endIndex": 52, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 52, "endIndex": 56, "scopes": ["source.abl", "support.function.abl"] },  // 'time'
    { "startIndex": 56, "endIndex": 57, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 57, "endIndex": 58, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 58, "endIndex": 63, "scopes": ["source.abl", "support.function.abl"] },  // 'etime'
    { "startIndex": 63, "endIndex": 64, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 64, "endIndex": 67, "scopes": ["source.abl", "keyword.other.abl"] },  // 'mod'
    { "startIndex": 67, "endIndex": 68, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 68, "endIndex": 72, "scopes": ["source.abl", "constant.numeric.abl"] },  // '1000'
    { "startIndex": 72, "endIndex": 73, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 73, "endIndex": 74, "scopes": ["source.abl", "punctuation.terminator.abl"] }  // '.'
  ];
  shared.itShouldMatchExpectedScopes(statement, expectedTokens);
})

describe('', () => {
  let statement = `v-test = substitute("b64mime_&12", int(today), time, etime mod 1000).`;
  let expectedTokens = [
    { "startIndex": 0, "endIndex": 6, "scopes": ["source.abl", "variable.other.abl"] },  // 'v-test'
    { "startIndex": 6, "endIndex": 7, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 7, "endIndex": 8, "scopes": ["source.abl", "keyword.operator.abl"] },  // '='
    { "startIndex": 8, "endIndex": 9, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 9, "endIndex": 19, "scopes": ["source.abl", "support.function.abl"] },  // 'substitute'
    { "startIndex": 19, "endIndex": 20, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 20, "endIndex": 21, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.begin.abl"] },  // '"'
    { "startIndex": 21, "endIndex": 29, "scopes": ["source.abl", "string.quoted.double.abl"] },  // 'b64mime_'
    { "startIndex": 29, "endIndex": 31, "scopes": ["source.abl", "string.quoted.double.abl", "constant.other.placeholder.abl"] },  // '&1'
    { "startIndex": 31, "endIndex": 32, "scopes": ["source.abl", "string.quoted.double.abl"] },  // '2'
    { "startIndex": 32, "endIndex": 33, "scopes": ["source.abl", "string.quoted.double.abl", "punctuation.definition.string.end.abl"] },  // '"'
    { "startIndex": 33, "endIndex": 34, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 34, "endIndex": 35, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 35, "endIndex": 38, "scopes": ["source.abl", "support.function.abl"] },  // 'int'
    { "startIndex": 38, "endIndex": 39, "scopes": ["source.abl", "meta.brace.round.abl"] },  // '('
    { "startIndex": 39, "endIndex": 44, "scopes": ["source.abl", "support.function.abl"] },  // 'today'
    { "startIndex": 44, "endIndex": 45, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 45, "endIndex": 46, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 46, "endIndex": 47, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 47, "endIndex": 51, "scopes": ["source.abl", "support.function.abl"] },  // 'time'
    { "startIndex": 51, "endIndex": 52, "scopes": ["source.abl", "punctuation.separator.comma.abl"] },  // ','
    { "startIndex": 52, "endIndex": 53, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 53, "endIndex": 58, "scopes": ["source.abl", "support.function.abl"] },  // 'etime'
    { "startIndex": 58, "endIndex": 59, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 59, "endIndex": 62, "scopes": ["source.abl", "keyword.other.abl"] },  // 'mod'
    { "startIndex": 62, "endIndex": 63, "scopes": ["source.abl"] },  // ' '
    { "startIndex": 63, "endIndex": 67, "scopes": ["source.abl", "constant.numeric.abl"] },  // '1000'
    { "startIndex": 67, "endIndex": 68, "scopes": ["source.abl", "meta.brace.round.abl"] },  // ')'
    { "startIndex": 68, "endIndex": 69, "scopes": ["source.abl", "punctuation.terminator.abl"] }  // '.'
  ];
  shared.itShouldMatchExpectedScopes(statement, expectedTokens);
})