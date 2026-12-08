import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function APITesting() {
  return (
    <Page title="API Testing" note="DummyJSON with RestAssured, added in Phase 4.">
      <button className="btn" disabled>Run API tests (available after Phase 7)</button>
      <DataTable title="Scenarios and results" columns={['Method','Endpoint','Description','Expected','Actual','Time (ms)','Result','Response']} empty="No scenarios yet" />
    </Page>
  )
}
