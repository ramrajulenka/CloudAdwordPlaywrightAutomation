import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/deshboard-data";

test("Verify Calendar Next Month Button Functionality", async ({ dashboard, util }) => {

  // Launch the Dashboard
  await dashboard.launchDashboard();

  // Open the Calendar
  await util.action.clickElement(dashboard.calendar.icon);

  // Verify Next Month Button Visibility
  await util.assert.toBeVisible(dashboard.calendar.nextMonthButton);

  // Click the Next Month Button
  await util.action.clickElement(dashboard.calendar.nextMonthButton);

  // Verify Updated Month and Year
  await util.assert.toHaveText(
    dashboard.calendar.monthYearButton,
    testData.Calendar.nextMonth
  );

});