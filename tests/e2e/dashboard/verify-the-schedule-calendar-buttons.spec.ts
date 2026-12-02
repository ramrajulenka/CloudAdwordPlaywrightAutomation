import {test} from "../../fixtures/test-fixtures"
import { testData } from "../../test-data/deshboard-data";

test("Verify The Schedule Calendar buttons ",async({dashboard,util})=>{

await dashboard.launchDashboard();
await util.assert.toBeDisabled(dashboard.scheduleCalendar.todayButton);
await util.action.clickElement(dashboard.scheduleCalendar.nextMonthButton);
await util.assert.toHaveText(dashboard.scheduleCalendar.getVerifyMonthText("January 2027"),testData.Calendar.nextMonth);
await util.action.clickElement(dashboard.scheduleCalendar.previousMonthButton);
await util.assert.toHaveText(dashboard.scheduleCalendar.getVerifyMonthText("December 2026"),testData.Calendar.previousMonth);
await util.assert.toBeVisible(dashboard.scheduleCalendar.todayButton)
})