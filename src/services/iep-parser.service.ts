import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "/pdf.worker.min.mjs";

export interface ParsedGoal {
  category: string;
  text: string;
}

export async function extractTextFromPdf(
  file: File
): Promise<string> {
  const arrayBuffer =
    await file.arrayBuffer();

  const pdf =
    await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise;

  let fullText = "";

  for (
    let i = 1;
    i <= pdf.numPages;
    i++
  ) {
    console.log(
      `Reading page ${i} of ${pdf.numPages}`
    );

    const page =
      await pdf.getPage(i);

    const content =
      await page.getTextContent();

    const text = content.items
      .map((item: any) => {
        if ("str" in item) {
          return item.str;
        }

        return "";
      })
      .join(" ");

    fullText += text + "\n";
  }

  return fullText;
}

export function extractGoals(
  text: string
): ParsedGoal[] {
  const goals: ParsedGoal[] = [];

  const annualGoalIndex =
    text.indexOf(
      "Tujuan Jangka Pendek"
    );

  if (annualGoalIndex === -1) {
    return [];
  }

  const section =
    text.substring(
      annualGoalIndex
    );

  const categoryRegex =
    /(\d+)\s+([^0-9]+?(?:\(SFA\)|\(OTPF-4\)|\(DIR\/Floortime\)|\(Sensory Integration\)|\(SFA & OTPF-4\)))/gis;

  const categories =
    Array.from(
      section.matchAll(
        categoryRegex
      )
    );

  console.table(
    categories.map((c) => ({
      number: c[1],
      category: c[2],
    }))
  );

  for (
    let i = 0;
    i < categories.length;
    i++
  ) {
    
    const currentCategory =
  categories[i][2]
    .replace(/[⃣🔟0-9]/g, "")
    .replace(/\s+/g, " ")
    .trim();

    const start =
      categories[i].index || 0;

    const end =
      i + 1 < categories.length
        ? categories[i + 1].index || section.length
        : section.length;

    const categorySection =
      section.substring(
        start,
        end
      );

    const goalRegex =
      /Tujuan\s*\d+\s*:\s*(?:Dalam\s+\d+\s+bulan,\s*)?(.*?)(?=(?:Tujuan\s*\d+\s*:|●|Specific|Measurable|Achievable|Relevant|Time-bound|\d+\s+.+?\(|$))/gis;

    const goalMatches =
      Array.from(
        categorySection.matchAll(
          goalRegex
        )
      );

    for (
      const goalMatch
      of goalMatches
    ) {
      const goalText =
        goalMatch[1]
          .replace(
            /^Alif\s+/i,
            ""
          )
          .replace(
            /\s+/g,
            " "
          )
          .trim();

      if (
        goalText.length < 10 ||
        /^Specific/i.test(
          goalText
        ) ||
        /^Measurable/i.test(
          goalText
        ) ||
        /^Achievable/i.test(
          goalText
        ) ||
        /^Relevant/i.test(
          goalText
        ) ||
        /^Time-bound/i.test(
          goalText
        )
      ) {
        continue;
      }

      goals.push({
        category:
          currentCategory,
        text: goalText,
      });
    }
  }

  return goals.filter(
    (
      goal,
      index,
      self
    ) =>
      index ===
      self.findIndex(
        (g) =>
          g.category ===
            goal.category &&
          g.text ===
            goal.text
      )
  );
}

export async function parseIepFile(
  file: File
): Promise<ParsedGoal[]> {
  if (!file) {
    return [];
  }

  const text =
    await extractTextFromPdf(
      file
    );

  console.log(
    "========== PDF TEXT =========="
  );

  const annualGoalIndex =
    text.indexOf(
      "TUJUAN TAHUNAN"
    );

  console.log(
    "TUJUAN TAHUNAN INDEX:",
    annualGoalIndex
  );

  if (
    annualGoalIndex !== -1
  ) {
    console.log(
      text.substring(
        annualGoalIndex,
        annualGoalIndex + 8000
      )
    );
  }

  const goals =
    extractGoals(text);

  console.log(
    "========== PARSED GOALS =========="
  );

  console.table(goals);

  return goals;
}