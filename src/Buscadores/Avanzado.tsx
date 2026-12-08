import { InputText } from '@victorequena22/component-bootstrap'
import { Col, Card, Row, Button, InputGroup, Accordion } from 'react-bootstrap'
import React from 'react'
import CardBuscador from './Card'
export default class CardBuscadorAvanzado<p = {}> extends CardBuscador<p> {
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
          <Card.Header className='bg-info d-flex'>
            <Title />
          </Card.Header>
          <Card.Body>
            <Buscador />
            <Accordion.Collapse eventKey='0'>
              <Card>
                <Card.Body>
                  <Avansado />
                </Card.Body>
              </Card>
            </Accordion.Collapse>
            <Col md={12}>
              <Body />
            </Col>
          </Card.Body>
        </Card>
      </Accordion>
    )
  }
  Buscador() {
    return (
      <Row className='d-flex' style={{ paddingBottom: '15px' }}>
        <Col md={9} className='me-auto'>
          <InputGroup>
            <InputGroup.Text>{this.buscarLabel}</InputGroup.Text>
            <InputText name='buscar' upper setData={this.setState} update='buscar' value={this.state.buscar} />
            <Button variant='primary'>
              <i className='fa fa-search'></i> BUSCAR
            </Button>
            <Accordion.Button
              data-tip='BUSQUEDA DETALLADA'
              onClick={() => {
                this.setState({ open: !this.state.open })
              }}
            >
              <i className='fa fa-wrench'></i> DETALLADO
            </Accordion.Button>
          </InputGroup>
        </Col>
      </Row>
    )
  }
}
