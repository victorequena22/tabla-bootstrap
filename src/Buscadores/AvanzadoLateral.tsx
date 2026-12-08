import { Col, Card, Row, Accordion } from 'react-bootstrap'
import React from 'react'
import CardBuscador from './Card'
export default class CardBuscadorAvanzadoLateral<p = {}> extends CardBuscador<p> {
  permiso = ''
  constructor(p: any) {
    super(p)
    this.Avansado = this.Avansado.bind(this)
  }
  Avansado() {
    return <></>
  }
  render() {
    const { Body, Buscador, Avansado, Title } = this
    return (
      <Accordion>
        <Card>
          <Card.Header className='bg-info d-flex row'>
            <Accordion.Button data-tip='BUSQUEDA DETALLADA' onClick={() => this.setState({ open: !this.state.open })}>
              <i className='fa fa-wrench'></i>
            </Accordion.Button>
            <Title />
          </Card.Header>
          <Card.Body>
            <Row>
              <Card style={{ width: '20%' }} as={Accordion.Collapse} eventKey='0'>
                <Card.Body>
                  <Avansado />
                </Card.Body>
              </Card>
              <Card>
                <Buscador />
                <Col md={12}>
                  <Body />
                </Col>
              </Card>
            </Row>
          </Card.Body>
        </Card>
      </Accordion>
    )
  }
}
