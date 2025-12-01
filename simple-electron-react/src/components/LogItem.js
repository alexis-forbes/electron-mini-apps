import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'
import Moment  from 'react-moment'

const LogItem = ({ log, deleteItem }) => {
  const { _id, priority, text, user, created } = log

  const setVariant = () => {
		switch (priority) {
			case 'High':
				return 'danger'
			case 'Moderate':
				return 'warning'
			case 'Low':
			default:
				return 'success'
		}
	}

  return (
    <tr>
      <td><Badge bg={setVariant()} className='p-2'>{priority}</Badge></td>
      <td>{text}</td>
      <td>{user}</td>
      <td>
        <Moment format='MMM Do YYYY, h:mm:ss a'>{new Date(created)}</Moment>
      </td>
      <td>
        <Button variant="danger" size='sm' onClick={() => deleteItem(_id)}>x</Button>
      </td>
    </tr>
  )
}

export default LogItem