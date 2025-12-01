import { useState } from 'react'
import Container from 'react-bootstrap/Container'
import Table from 'react-bootstrap/Table'
import LogItem from './LogItem'
import Alert from 'react-bootstrap/Alert'
import AddLogItem from './AddLogItem'

const App = () => {
	// MongoDB creates an object Id and puts it in a key _id object 
	const [logs, setLogs] = useState([
		{
			_id: 1,
			text: 'This is log 1', 
			priority: 'Low',
			user: 'Brad',
			created: new Date().toString()
		},
		{
			_id: 2,
			text: 'This is log 2', 
			priority: 'Moderate',
			user: 'Kate',
			created: new Date().toString()
		},
		{
			_id: 3,
			text: 'This is log 3', 
			priority: 'High',
			user: 'John',
			created: new Date().toString()
		},
	])
	const [alert, setAlert] = useState({ show: false, message: '', variant: 'success'})

	useEffect(() => {
		// as soon as this component mounts let main process know we are ready to get those logs
		ipcRenderer.send('logs:load')

		const onLogsGet = (_event, dbLogs) => {
			setLogs(dbLogs)
		}

		ipcRenderer.on('logs:get', onLogsGet)

		return () => {
			ipcRenderer.removeListener('logs:get', onLogsGet)
		}
	}, [])

	// bubble up submit value from child to parent
	const addItem = (item) => {
		if (item.text === '' || item.user === '' || item.priority === '') {
			showAlert('Please enter all fields', 'danger')
			// salir temprano de la función, el cancelar el submit ya lo have e.preventDefault()
			return
		}
		// these will later on come from the DB
		item._id = Math.floor(Math.random() * 90000) + 10000
		item.created = new Date().toString()
		setLogs([
			...logs,
			item
		])
		showAlert('Log Added')
	}

	const deleteItem = (_id) => {
		console.log(_id)
		// more secure using previous list before updating it
		setLogs((prevLogs) => prevLogs.filter((log) => log._id !== _id))
		showAlert('Log Removed')
	}

	const showAlert = (message, variant = 'success', seconds = 3000) => {
		setAlert({
			show: true, 
			message, 
			variant, 
			seconds
		})

		setTimeout(() => {
			setAlert({
				show: false, 
				message: '',
				variant: 'success'
			})
		}, seconds)
	}

	// fetch from DB logs and use IPC to send them to the renderer to render
	return (
		<Container className='app'>
			<AddLogItem addItem={addItem} />
			{alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}
			<Table>
				<thead>
					<tr>
						<th>Priority</th>
						<th>Log Text</th>
						<th>User</th>
						<th>Created</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{logs.map((log) => (
							<LogItem key={log._id} log={log} deleteItem={deleteItem}/>
						))}
				</tbody>
			</Table>
		</Container>
	)
}

export default App
