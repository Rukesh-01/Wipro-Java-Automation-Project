import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function ExecutionHistory() {
  return (
    <Page title="Execution History" note="Runs appear here once execution management exists.">
      <DataTable title="Executions" columns={['ID','Suite','Date and time','Total','Passed','Failed','Skipped','Duration','Status','Details']} />
    </Page>
  )
}
