import jsPDF from 'jspdf';

import {
  DailyRecord,
  Student
} from '../types';

function checkPageBreak(
  pdf: jsPDF,
  y: number
): number {

  if (y > 260) {

    pdf.addPage();

    return 20;

  }

  return y;

}

export async function generateRecordPdf(
  record: DailyRecord,
  student: Student
): Promise<Blob> {

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  let y = 20;

  pdf.setFontSize(18);

  pdf.text(
    'DAILY REPORT',
    105,
    y,
    {
      align: 'center'
    }
  );

  y += 12;

  pdf.setFontSize(10);

  pdf.text(
    `Generated: ${new Date().toLocaleString('id-ID')}`,
    105,
    y,
    {
      align: 'center'
    }
  );

  y += 10;

  pdf.rect(
    15,
    y,
    180,
    38
  );

  y += 8;

  pdf.setFontSize(11);

  pdf.text(
    `Name`,
    20,
    y
  );

  pdf.text(
    `: ${student.name}`,
    55,
    y
  );

  y += 7;

  pdf.text(
    `Class`,
    20,
    y
  );

  pdf.text(
    `: ${student.class}`,
    55,
    y
  );

  y += 7;

  pdf.text(
    `NISN`,
    20,
    y
  );

  pdf.text(
    `: ${student.nisn ?? '-'}`,
    55,
    y
  );

  y += 7;

  pdf.text(
    `Date`,
    20,
    y
  );

  pdf.text(
    `: ${new Date(
      record.date
    ).toLocaleDateString(
      'id-ID'
    )}`,
    55,
    y
  );

  y += 20;

  const grouped =
    new Map<
      string,
      {
        text: string;
        score: number;
      }[]
    >();

  Object.entries(
    record.scores
  ).forEach(
    ([indicatorId, score]) => {

      const indicator =
        student.indicators.find(
          item =>
            item.id ===
            indicatorId
        );

      if (!indicator) {
        return;
      }

      if (
        !grouped.has(
          indicator.category
        )
      ) {

        grouped.set(
          indicator.category,
          []
        );

      }

      grouped.get(
        indicator.category
      )!.push({
        text:
          indicator.text,
        score
      });

    }
  );

  pdf.setFontSize(14);

  pdf.text(
    'ASSESSMENT RESULTS',
    20,
    y
  );

  y += 10;

  grouped.forEach(
    (
      indicators,
      category
    ) => {

      y =
        checkPageBreak(
          pdf,
          y
        );

      pdf.setFontSize(
        12
      );

      pdf.setFont(
        'helvetica',
        'bold'
      );

      pdf.text(
        category.toUpperCase(),
        20,
        y
      );

      y += 8;

      pdf.setFont(
        'helvetica',
        'normal'
      );

      indicators.forEach(
        item => {

          y =
            checkPageBreak(
              pdf,
              y
            );

          const stars =
            `[${item.score}]`;

          const wrapped =
            pdf.splitTextToSize(
              item.text,
              130
            );

          pdf.setFont(
            'helvetica',
            'bold'
          );

          pdf.text(
            `${item.score}/5`,
            20,
            y
          );

          pdf.setFont(
            'helvetica',
            'normal'
          );

          pdf.text(
            wrapped,
            45,
            y
          );

          y +=
            wrapped.length *
            6 +
            4;

        }
      );

      y += 5;

    }
  );

  y =
    checkPageBreak(
      pdf,
      y
    );

  pdf.setFontSize(14);

  pdf.text(
    'ACTIVITY LOG',
    20,
    y
  );

  y += 10;

  pdf.setFontSize(11);

  const activityLines =
    pdf.splitTextToSize(
      record.activityLog ||
      '-',
      170
    );

  pdf.text(
    activityLines,
    20,
    y
  );

  y +=
    activityLines.length *
    6 +
    10;

  if (record.summary) {

    y =
      checkPageBreak(
        pdf,
        y
      );

    pdf.setFontSize(
      14
    );

    pdf.text(
      'SUMMARY',
      20,
      y
    );

    y += 10;

    pdf.setFontSize(
      11
    );

    const summaryLines =
      pdf.splitTextToSize(
        record.summary,
        170
      );

    pdf.text(
      summaryLines,
      20,
      y
    );

  }

  const totalPages =
    pdf.getNumberOfPages();

  for (
    let i = 1;
    i <= totalPages;
    i++
  ) {

    pdf.setPage(i);

    pdf.setFontSize(8);

    pdf.text(
      `Page ${i} of ${totalPages}`,
      105,
      290,
      {
        align: 'center'
      }
    );

  }

  return pdf.output(
    'blob'
  );

}