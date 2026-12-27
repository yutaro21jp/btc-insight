import type { Heading, List, Root } from 'mdast'
import { toString } from 'mdast-util-to-string'

// Work on parsed headings so code samples are ignored and links inside headings
// contribute their label without nesting a second link in the contents.
export function articleContents() {
  return (tree: Root) => {
    const sections = tree.children.filter(
      (node): node is Heading => node.type === 'heading' && node.depth === 2
    )
    if (sections.length < 3) return

    const contents: List = {
      type: 'list',
      ordered: false,
      spread: false,
      data: { hName: 'nav' },
      children: sections.map((heading, index) => {
        const id = 'section-' + (index + 1)
        heading.data = { ...heading.data, hProperties: { id } }
        return {
          type: 'listItem',
          spread: false,
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'link',
                  url: '#' + id,
                  children: [{ type: 'text', value: toString(heading) }],
                },
              ],
            },
          ],
        }
      }),
    }
    tree.children.splice(tree.children.indexOf(sections[0]), 0, contents)
  }
}
