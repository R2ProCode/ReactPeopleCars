import React, { Component } from "react";
import axios from "axios";
import withRouter from '../components/withRouter';

class AddCar extends Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: ''
        },
        car: {
            make: '',
            model: '',
            year: '',
            personId: this.props.params.id
        }
    }

    componentDidMount = async () => {
        const { data } = await axios.get(`/api/people/getPerson?id=${this.props.params.id}`);
        this.setState({ person: data });
    }

    onTextChange = e => {
        const copy = this.state.car;
        copy[e.target.name] = e.target.value;
        this.setState({ car: copy });
    }

    onSubmitClick = async () => {
        await axios.post('/api/cars/add', this.state.car);
        this.props.navigate('/');
    }

    render() {
        const { firstName, lastName } = this.state.person;
        const { make, model, year } = this.state.car;
        return (
            <div className="container" style={{ marginTop: 60 }}>
                <div style={{ minHeight: 1000, paddingTop: 200 }}>
                    <div className="row">
                        <div className="col-md-6 offset-md-3 card bg-light p-4">
                            <h2>Add a New Car for {firstName + ' ' + lastName}</h2>
                            <input type="text"
                                className="form-control"
                                name="make"
                                placeholder="Make"
                                value={make}
                                onChange={this.onTextChange}
                            />
                            <br />
                            <input type="text"
                                className="form-control"
                                name="model"
                                placeholder="Model"
                                value={model}
                                onChange={this.onTextChange}
                            />
                            <br />
                            <input type="text"
                                className="form-control"
                                name="year"
                                placeholder="Year"
                                value={year}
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

export default withRouter(AddCar);