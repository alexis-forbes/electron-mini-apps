import { useState } from  'react'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'

const AddLogItem = ({ addItem }) => {
  const [text, setText] = useState('')
  const [user, setUser] = useState('')
  const [priority, setPriority] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    addItem({text, user, priority})

    // clean
    setText('')
    setUser('')
    setPriority('')
  }

  return (
    <Card className='mt-5 mb-3'>
      <Card.Body>
        <Form onSubmit={onSubmit}>
          <Row className='my-3'>
            <Col>
              <Form.Control
                type='text'
                placeholder='Log Text'
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </Col>
          </Row>
          <Row className='my-3'>
            <Col>
              <Form.Control
                type='text'
                placeholder='User'
                value={user}
                onChange={(e) => setUser(e.target.value)}
              />
            </Col>
          </Row>
          <Row className='my-3'>
            <Col>
              <Form.Select
                aria-label='Priority'
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value=''>Select Priority</option>
                <option value='Low'>Low</option>
                <option value='Moderate'>Moderate</option>
                <option value='High'>High</option>
              </Form.Select>
            </Col>
          </Row>
          <Row className='my-3'>
            <Col>
              <Button type='submit' variant='secondary' className='w-100'>Add Log</Button>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default AddLogItem