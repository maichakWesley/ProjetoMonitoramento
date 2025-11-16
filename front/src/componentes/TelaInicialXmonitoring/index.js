import './estilo.css';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';

function TelaInicialXmonitoring() {
    const userLogin = 'adm';
    const userPassword = 'admXmonitoring';

    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [showModal, setShowModal] = useState(false); // Estado para controlar a visibilidade do modal
    const navigate = useNavigate();

    function loginAutenticacao() {
        if (userLogin === login && password === userPassword) {

            navigate('/TelasAlertasCentral');
        } else {
            setShowModal(true);
            // console.log('negado');
        }
    }

    function handleClose() {
        setShowModal(false);
    }



    return (
        <>
          <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Erro no Login</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Usuário ou senha incorretos. Por favor, tente novamente.</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Fechar
                    </Button>
                </Modal.Footer>
            </Modal>

            <div className='fundo'>
                <Card style={{ width: '30%', position: 'absolute', top: '20%', left: '35%' }}>
                    {/* <div className='fundoX'> */}
                    <p style={{ fontFamily: 'Verdana, sans-serif', fontWeight: 'bold', fontSize: '1000%', position: 'relative', left: '35%', top: '-10%' }}>X</p>
                    {/* </div> */}


                    <p style={{ position: 'relative', left: '20%', marginTop: '-12%', fontSize: '150%' }}>Welcome to Xmonitoring</p>
                    <Card.Body>
                        <Card.Text>
                            <Form>
                                <Form.Group className="mb-3" controlId="formBasicEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control type="email" placeholder="Enter login" value={login} onChange={(e) => setLogin(e.target.value)} />
                                    <Form.Text className="text-muted">
                                        We'll never share your login with anyone else.
                                    </Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                </Form.Group>
                                {/* <Link to='/TelasAlertasCentral'> */}
                                <Button onClick={loginAutenticacao} variant="primary" type="submit" style={{ position: 'relative', left: '35%', width: '30%' }}>
                                    Submit
                                </Button>
                                {/* </Link> */}
                            </Form>
                        </Card.Text>
                    </Card.Body>
                </Card>
            </div>

        </>
    )
}

export default TelaInicialXmonitoring;
