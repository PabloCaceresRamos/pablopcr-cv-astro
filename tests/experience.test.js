import test from "node:test";
import assert from "node:assert/strict";
import { jobs } from "../src/data/jobsData.js";
import { calculateExperienceMonths, formatExperienceMonths } from "../src/utils/experience.js";

test("la experiencia actual crece con la fecha de cada visita", () => {
  const periods = jobs.flatMap((job) => job.time);
  assert.equal(calculateExperienceMonths(periods, new Date(2026, 8, 26)), 65);
  assert.equal(calculateExperienceMonths(periods, new Date(2026, 9, 1)), 66);
  assert.equal(formatExperienceMonths(65), "5 años y 5 meses");
});

test("los cambios de empresa y los empleos simultáneos no duplican meses", () => {
  const periods = ["01/2024 - 03/2024", "03/2024 - 05/2024", "02/2024 - 04/2024"];
  assert.equal(calculateExperienceMonths(periods, new Date(2024, 11, 1)), 5);
});

test("respeta los meses sin empleo y los periodos de un solo mes", () => {
  const periods = ["11/2023 - 01/2024", "03/2024 - 03/2024"];
  assert.equal(calculateExperienceMonths(periods, new Date(2024, 11, 1)), 4);
});

test("no cuenta empleos ni meses futuros", () => {
  const periods = ["01/2026 - 12/2026", "04/2026 - Actualidad"];
  assert.equal(calculateExperienceMonths(periods, new Date(2026, 1, 1)), 2);
  assert.equal(calculateExperienceMonths(["04/2026 - Actualidad"], new Date(2026, 1, 1)), 0);
  assert.equal(calculateExperienceMonths([], new Date(2026, 1, 1)), 0);
});

test("formatea años y meses en singular y plural", () => {
  for (const [months, expected] of [[0, "0 meses"], [1, "1 mes"], [2, "2 meses"], [12, "1 año"], [13, "1 año y 1 mes"], [24, "2 años"]]) {
    assert.equal(formatExperienceMonths(months), expected);
  }
});
