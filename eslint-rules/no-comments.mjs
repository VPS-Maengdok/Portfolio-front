const ALLOWED = /^\s*(eslint-(disable|enable)(-next-line|-line)?\b|@ts-expect-error\b)/;

const rule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      noComment:
        'Comments are not allowed. Only eslint-disable and @ts-expect-error directives are accepted.',
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (ALLOWED.test(comment.value)) continue;
          context.report({ loc: comment.loc, messageId: 'noComment' });
        }
      },
    };
  },
};

export default rule;
