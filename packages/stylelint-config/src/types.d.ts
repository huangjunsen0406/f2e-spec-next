declare module 'postcss-less' {
  import type { Syntax } from 'postcss';
  const syntax: Syntax;
  export default syntax;
}

declare module 'stylelint-scss' {
  import type { Plugin } from 'stylelint';
  const plugins: Plugin[];
  export default plugins;
}
