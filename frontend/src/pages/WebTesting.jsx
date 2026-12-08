import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function WebTesting() {
  return (
    <Page title="Web Testing" note="SauceDemo with Selenium, added in Phase 3.">
      <button className="btn" disabled>Run web tests (available after Phase 7)</button>
      <DataTable title="Scenarios and results" columns={['Scenario','Description','Tag','Status','Failure message','Screenshot','Details']} empty="No scenarios yet" />
    </Page>
  )
}
