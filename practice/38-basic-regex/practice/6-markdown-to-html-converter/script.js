// Select the three HTML elements we need
const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
    // Get the current text entered by the user
    let markdown = markdownInput.value;


    // ==========================================
    // CONVERT HEADINGS
    // ==========================================

    /*
    REGEX: /^[ \t]*### (.+)$/gm

    ^       → Matches the beginning of a line.
    [ \t]   → Matches a space or a tab character.
    *       → Matches the preceding pattern zero or more times.
    ###     → Matches three literal hash characters.
    (space) → Matches the required space after ###.
    (       → Opens a capturing group.
    .       → Matches any character except a line break.
    +       → Matches the preceding pattern one or more times.
    )       → Closes the capturing group.
    $       → Matches the end of a line.
    g       → Finds all matches instead of stopping at the first.
    m       → Makes ^ and $ work on individual lines.

    HOW THEY WORK TOGETHER:

    ^[ \t]* ensures that only spaces or tabs are allowed
    before the heading symbols.

    ### followed by a space identifies a level-three heading.

    (.+) captures everything after the heading symbols
    until the end of the line.

    $1 represents the text captured by the first group.

    Example:
    "### Hello World"
    Captured group ($1): "Hello World"
    Result: "<h3>Hello World</h3>"

    "some text ### Hello World" will not be converted
    because ### is not at the beginning of the line.
    */

    markdown = markdown.replace(
        /^[ \t]*### (.+)$/gm,
        "<h3>$1</h3>"
    );


    // Convert level-two headings.
    // Same regex as above, but matches two hash characters.
    // Example: "## About Me" → "<h2>About Me</h2>"

    markdown = markdown.replace(
        /^[ \t]*## (.+)$/gm,
        "<h2>$1</h2>"
    );


    // Convert level-one headings.
    // Same regex as above, but matches one hash character.
    // Example: "# Welcome" → "<h1>Welcome</h1>"

    markdown = markdown.replace(
        /^[ \t]*# (.+)$/gm,
        "<h1>$1</h1>"
    );


    // ==========================================
    // CONVERT BOLD TEXT (ASTERISKS)
    // ==========================================

    /*
    REGEX: /\*\*(.+?)\*\*(?!\*)/g

    \       → Escapes a special regex character.
    \*      → Matches a literal asterisk.
    \*\*    → Matches two literal asterisks.
    ( )     → Creates a capturing group.
    .       → Matches any character except a line break.
    +       → Matches one or more characters.
    ?       → Makes the + quantifier lazy.
    (?!\*)  → Negative lookahead.
              Ensures the next character is not an asterisk.
    g       → Finds all matches.

    HOW THEY WORK TOGETHER:

    The first \*\* finds the opening double asterisks.

    (.+?) captures the text between the opening
    and closing double asterisks.

    The second \*\* finds the closing double asterisks.

    (?!\*) prevents the closing double asterisks
    from being immediately followed by another asterisk.

    This helps handle italic text nested inside bold text.

    Example:
    "**Hello World**"
    Captured group ($1): "Hello World"
    Result: "<strong>Hello World</strong>"

    NESTED EXAMPLE:

    "**this is a *quote***"

    The negative lookahead ensures that the final two
    asterisks are treated as the closing bold symbols.

    Captured group: "this is a *quote*"

    Result:
    "<strong>this is a *quote*</strong>"

    The remaining single asterisks will be converted
    later by the italic regex.
    */

    markdown = markdown.replace(
        /\*\*(.+?)\*\*(?!\*)/g,
        "<strong>$1</strong>"
    );


    // ==========================================
    // CONVERT BOLD TEXT (UNDERSCORES)
    // ==========================================

    /*
    REGEX: /__(.+?)__/g

    __      → Matches two literal underscores.
    ( )     → Creates a capturing group.
    .       → Matches any character except a line break.
    +       → Matches one or more characters.
    ?       → Makes the + quantifier lazy.
    __      → Matches the closing double underscores.
    g       → Finds all matches.

    HOW THEY WORK TOGETHER:

    The first __ finds the opening double underscores.

    (.+?) captures the text inside them.

    The second __ finds the closing double underscores.

    Unlike asterisks, underscores are not special regex
    characters, so they do not need to be escaped.

    Example:
    "__JavaScript__"
    Captured group ($1): "JavaScript"
    Result: "<strong>JavaScript</strong>"
    */

    markdown = markdown.replace(
        /__(.+?)__/g,
        "<strong>$1</strong>"
    );


    // ==========================================
    // CONVERT ITALIC TEXT (ASTERISKS)
    // ==========================================

    /*
    REGEX: /\*(.+?)\*/g

    // \*      → Matches a literal asterisk.
    // ()     → Creates a capturing group.
    // .       → Matches any character except a line break.
    // +       → Matches one or more characters.
    // ?       → Makes the + quantifier lazy.
    // \*      → Matches the closing literal asterisk.
    //     g       → Finds all matches.

    // HOW THEY WORK TOGETHER:

    // The first \* finds the opening asterisk.

    // (.+?) captures the text between the asterisks.

    // The second \* finds the closing asterisk.

    // $1 inserts the captured text between the < em > tags.

    //     Example:
    // "*Hello World*"
    // Captured group($1): "Hello World"
    // Result: "<em>Hello World</em>"

    // Bold must be converted before italic because
    // both patterns use asterisks.
    // */

    markdown = markdown.replace(
        /\*(.+?)\*/g,
        "<em>$1</em>"
    );


    // ==========================================
    // CONVERT ITALIC TEXT (UNDERSCORES)
    // ==========================================

    /*
    REGEX: /_(.+?)_/g

    _       → Matches an opening underscore.
    ( )     → Creates a capturing group.
    .       → Matches any character except a line break.
    +       → Matches one or more characters.
    ?       → Makes the + quantifier lazy.
    _       → Matches the closing underscore.
    g       → Finds all matches.

    HOW THEY WORK TOGETHER:

    Find an opening underscore, capture the text
    inside it, and find the closing underscore.

    Example:
    "_Learning JavaScript_"
    Captured group ($1): "Learning JavaScript"
    Result: "<em>Learning JavaScript</em>"
    */

    markdown = markdown.replace(
        /_(.+?)_/g,
        "<em>$1</em>"
    );


    // ==========================================
    // CONVERT IMAGES
    // ==========================================

    /*
    REGEX: /!\[([^\]]*)\]\(([^)]*)\)/g

    !        → Matches a literal exclamation mark.
    \[       → Matches a literal opening square bracket.

    ([^\]]*) → First capturing group:
        [ ]  → Defines a character class.
        ^    → Inside a character class, means NOT.
        \]   → Represents a literal closing square bracket.
        *    → Matches zero or more characters.

        Together, this captures everything until
        a closing square bracket is encountered.

    \]       → Matches the closing square bracket.
    \(       → Matches a literal opening parenthesis.

    ([^)]*)  → Second capturing group:
        [ ]  → Defines a character class.
        ^    → Means NOT.
        )    → Represents a closing parenthesis.
        *    → Matches zero or more characters.

        Together, this captures everything until
        a closing parenthesis is encountered.

    \)       → Matches the closing parenthesis.
    g        → Finds all matches.

    HOW THEY WORK TOGETHER:

    !\[ identifies the beginning of a Markdown image.

    ([^\]]*) captures the alternative text ($1).

    \]\( matches the characters separating the
    alternative text from the image source.

    ([^)]*) captures the image source ($2).

    \) matches the end of the Markdown image.

    Example:
    "![My Photo](photo.jpg)"

    First capturing group ($1): "My Photo"
    Second capturing group ($2): "photo.jpg"

    Result:
    '<img alt="My Photo" src="photo.jpg">'
    */

    markdown = markdown.replace(
        /!\[([^\]]*)\]\(([^)]*)\)/g,
        '<img alt="$1" src="$2">'
    );


    // ==========================================
    // CONVERT LINKS
    // ==========================================

    /*
    REGEX: /\[([^\]]*)\]\(([^)]*)\)/g

    \[       → Matches an opening square bracket.
    ([^\]]*) → Captures everything except a closing
               square bracket (first capturing group).
    \]       → Matches the closing square bracket.
    \(       → Matches an opening parenthesis.
    ([^)]*)  → Captures everything except a closing
               parenthesis (second capturing group).
    \)       → Matches the closing parenthesis.
    g        → Finds all matches.

    HOW THEY WORK TOGETHER:

    The first capturing group captures the link text.

    The second capturing group captures the URL.

    $1 represents the link text.
    $2 represents the URL.

    Example:
    "[Google](https://google.com)"

    First capturing group ($1): "Google"
    Second capturing group ($2): "https://google.com"

    Result:
    '<a href="https://google.com">Google</a>'

    Notice that $2 comes before $1 in the replacement
    because the URL belongs inside the href attribute.

    Images must be converted before links because
    their Markdown patterns are almost identical.
    */

    markdown = markdown.replace(
        /\[([^\]]*)\]\(([^)]*)\)/g,
        '<a href="$2">$1</a>'
    );


    // ==========================================
    // CONVERT QUOTES
    // ==========================================

    /*
    REGEX: /^[ \t]*> (.+)$/gm

    ^       → Matches the beginning of a line.
    [ \t]   → Matches a space or tab.
    *       → Allows zero or more spaces or tabs.
    >       → Matches a literal greater-than symbol.
    (space) → Matches the required space after >.
    ( )     → Creates a capturing group.
    .       → Matches any character except a line break.
    +       → Matches one or more characters.
    $       → Matches the end of a line.
    g       → Finds all matches.
    m       → Makes ^ and $ work on individual lines.

    HOW THEY WORK TOGETHER:

    ^[ \t]* ensures that only spaces or tabs
    are allowed before the quote symbol.

    > followed by a space identifies a Markdown quote.

    (.+) captures the actual quote text.

    $1 inserts the captured text between
    the <blockquote> tags.

    Example:
    "> Never give up"

    Captured group ($1): "Never give up"

    Result:
    "<blockquote>Never give up</blockquote>"

    "some text > Never give up" will not be converted
    because > is not at the beginning of the line.
    */

    markdown = markdown.replace(
        /^[ \t]*> (.+)$/gm,
        "<blockquote>$1</blockquote>"
    );


    // ==========================================
    // REMOVE LINE BREAKS
    // ==========================================

    /*
    REGEX: /\r?\n/g

    \r      → Matches a carriage return.
    ?       → Makes the carriage return optional
              (zero or one occurrence).
    \n      → Matches a newline character.
    g       → Finds all matches.

    HOW THEY WORK TOGETHER:

    Windows commonly uses \r\n for line breaks.
    Linux and modern macOS commonly use \n.

    Making \r optional allows us to match both formats.

    Replace every matched line break with an empty
    string to join the converted HTML elements.

    Example:

    "<h1>Hello</h1>\n<h2>Welcome</h2>"

    Result:

    "<h1>Hello</h1><h2>Welcome</h2>"

    This is done last because we still need the
    individual lines when converting headings and quotes.
    */

    markdown = markdown.replace(/\r?\n/g, "");


    // Return the final converted HTML string
    return markdown;
}


// ==========================================
// HANDLE USER INPUT
// ==========================================

// The input event runs whenever the user types,
// deletes, or pastes text inside the Markdown input.
markdownInput.addEventListener("input", () => {

    // Call the function and store the returned HTML string
    const html = convertMarkdown();

    // Display the HTML code as ordinary text.
    // Example: <h1>Hello</h1>
    htmlOutput.textContent = html;

    // Interpret the HTML string as actual HTML elements.
    // Example: Hello displayed as a level-one heading.
    preview.innerHTML = html;
});