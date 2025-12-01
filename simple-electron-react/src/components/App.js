import { useState } from 'react'
import Container from 'react-bootstrap/Container'
import Table from 'react-bootstrap/Table'
import LogItem from './LogItem'

const App = () => {
	const [logs, setLogs] = useState([
		{
			id: 1,
			text: 'This is log 1', 
			priority: 'low',
			user: 'Brad',
			created: new Date().toString()
		},
		{
			id: 2,
			text: 'This is log 2', 
			priority: 'moderate',
			user: 'Kate',
			created: new Date().toString()
		},
		{
			id: 3,
			text: 'This is log 3', 
			priority: 'high',
			user: 'John',
			created: new Date().toString()
		},
	])
	// fetch from DB logs and use IPC to send them to the renderer to render
	return (
		<div>
		<Container className='app'>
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
							<LogItem />
						))}
				</tbody>
			</Table>
		</Container>
		</div>
	)
}

export default App
