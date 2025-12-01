import { useState, useEffect } from 'react'
import { ipcRenderer } from 'electron'
import Container from 'react-bootstrap/Container'
import Table from 'react-bootstrap/Table'
import LogItem from './LogItem'
import Alert from 'react-bootstrap/Alert'
import AddLogItem from './AddLogItem'

const App = () => {
	// MongoDB creates an object Id and puts it in a key _id object 
	const [logs, setLogs] = useState([])
	const [alert, setAlert] = useState({ show: false, message: '', variant: 'success'})

	useEffect(() => {
		// as soon as this component mounts let main process know we are ready to get those logs
		ipcRenderer.send('logs:load')

		const onLogsGet = (_event, dbLogs) => {
			setLogs(JSON.parse(dbLogs))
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

		// send to main process
		ipcRenderer.send('logs:add', item)
		
		/*
		item._id = Math.floor(Math.random() * 90000) + 10000
		item.created = new Date().toString()
		Adds logs to DOM but we want to send them to DB
		setLogs([
			...logs,
			item
		])
		*/
		showAlert('Log Added')
	}

	const deleteItem = (_id) => {
		console.log(_id)
		// more secure using previous list before updating it
		// setLogs((prevLogs) => prevLogs.filter((log) => log._id !== _id))
		ipcRenderer.send('logs:delete', _id)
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
