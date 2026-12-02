import{test} from "../../fixtures/test-fixtures"

test("Verify The calendar Time Buttons In The Dashboard Page",async({dashboard,util})=>{

    await dashboard.launchDashboard();
    await util.action.clickElement(dashboard.calendar.icon);
    await util.action.clickElement(dashboard.calendar.addHourButton);
    await util.action.clickElement(dashboard.calendar.minusHourButton);
    await util.action.clickElement(dashboard.calendar.addMinuteButton);
    await util.action.clickElement(dashboard.calendar.minusMinuteButton)
    await util.action.clickElement(dashboard.calendar.setButton);
    await util.assert.toBeVisible(dashboard.calendar.clearButton);
    await util.action.clickElement(dashboard.calendar.clearButton);
    await util.action.clickElement(dashboard.calendar.icon);
    await util.action.clickElement(dashboard.calendar.cancelButton);
    await util.assert.toBeHidden(dashboard.calendar.clearButton);


})