// "Files" in the hero terminal. `cat <file>` prints them with syntax
// highlighting, `java Shohan.java` boots the app. Code stays in English in
// both site languages, the way code usually does.

// Spring-Boot-style startup banner (figlet "standard" font).
export const banner = [
  " ____  _           _",
  "/ ___|| |__   ___ | |__   __ _ _ __",
  "\\___ \\| '_ \\ / _ \\| '_ \\ / _` | '_ \\ ",
  " ___) | | | | (_) | | | | (_| | | | |",
  "|____/|_| |_|\\___/|_| |_|\\__,_|_| |_|"
];

export const files = {
  'Shohan.java': {
    lang: 'java',
    lines: [
      "package com.mjashohan;",
      "",
      "/**",
      " * Software engineer, general purpose.",
      " * Ships on time. Writes tests.",
      " * Leaves code cleaner than it was found.",
      " */",
      "@SpringBootApplication",
      "public final class Shohan extends Engineer",
      "        implements Caffeinated, Debuggable {",
      "",
      "    private final String base = \"Essen, DE\";",
      "    private int coffee = 3; // cups per day, nominal",
      "    private final List<String> stack =",
      "            List.of(\"Java\", \"Liferay\", \"Spring\", \"React\");",
      "",
      "    public Solution solve(Problem problem) {",
      "        return problem.isInteresting()",
      "                ? deliver(think(problem))",
      "                : askForCoffee();",
      "    }",
      "",
      "    @Override",
      "    public LocalDate estimate(Task task) {",
      "        return task.deadline(); // then delivers early",
      "    }",
      "",
      "    public static void main(String[] args) {",
      "        SpringApplication.run(Shohan.class, args);",
      "    }",
      "}"
    ],
  },
  'application.yml': {
    lang: 'yaml',
    lines: [
      "# Runtime configuration for Shohan",
      "shohan:",
      "  location: Essen, DE",
      "  languages:",
      "    english: C1",
      "    bengali: native",
      "    german: B1        # patch pending",
      "  coffee:",
      "    max-cups: 3",
      "    fallback: second-bag",
      "  side-projects:",
      "    - homelab",
      "    - underwater-robotics",
      "    - german-tutorials",
      "",
      "spring:",
      "  profiles:",
      "    active: production"
    ],
  },
  'README.md': {
    lang: 'md',
    lines: [
      "# shohan",
      "",
      "Software engineer in Essen. Java by day, React by choice,",
      "Arduino when nobody is watching.",
      "",
      "## Usage",
      "",
      "Give it an interesting problem.",
      "Coffee is optional, but recommended.",
      "",
      "## Known issues",
      "",
      "- German articles are resolved at runtime",
      "- Has opinions about variable names",
      "- Will refactor your code \"while I'm in there\""
    ],
  },
};
