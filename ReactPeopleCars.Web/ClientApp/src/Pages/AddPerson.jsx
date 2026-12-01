import React, { Component } from "react";
import axios from "axios";
import withRouter from '../components/withRouter';

class AddPerson extends Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: '',
        }
    }

    onTextChange = e => {
        const copy = { ...this.state.person };
        copy[e.target.name] = e.target.value;
        this.setState({ person: copy });
    }

    onSubmitClick = async () => {
        await axios.post('/api/people/add', this.state.person);
        this.props.navigate('/');
    }

    render() {
        const { firstName, lastName, age } = this.state.person;
        return (
            <div className="container" style={{ marginTop: 60 }}>
                <div style={{ minHeight: 1000, paddingTop: 200 }}>
                    <div className="row">
                        <div className="col-md-6 offset-md-3 card bg-light p-4">
                            <h2>Add a New Person</h2>
                            <input type="text"
                                className="form-control"
                                name="firstName"
                                placeholder="First Name"
                                value={firstName}
                                onChange={this.onTextChange}
                            />
                            <br />
                            <input type="text"
                                className="form-control"
                                name="lastName"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={this.onTextChange}
                            />
                            <br />
                            <input type="text"
                                className="form-control"
                                name="age"
                                placeholder="Age"
                                value={age}
                                onChange={this.onTextChange}
                            />
                            <br />
                            <button onClick={this.onSubmitClick} className="btn btn-primary btn-lg btn-block">Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

};

export default withRouter(AddPerson);