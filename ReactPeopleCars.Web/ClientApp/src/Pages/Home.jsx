import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import PersonRow from '../components/PersonRow';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { Link } from "react-router-dom";

class Home extends React.Component {

    state = {
        searchText: '',
        people: [],
        isLoading: true
    }

    componentDidMount = () => {
        this.refreshPeople();
    }

    refreshPeople = async () => {
        let { data } = await axios.get('/api/people/getpeople');
        this.setState({ people: data, isLoading: false });
    }

    onSearchTextChange = (e) => {
        this.setState({ searchText: e.target.value, });
    }

    onClearClick = () => {
        this.setState({ searchText: '' });
    }

    render() {
        const { searchText } = this.state;

        return (
            <div className='container' style={{ marginTop: 80 }}>
                <div className='row'>
                    <div className='col-md-10'>
                        <input onChange={this.onSearchTextChange} value={this.state.searchText} type='text' className='form-control form-control-lg' placeholder='Search People' />
                    </div>
                    <div className='col-md-2'>
                        <button onClick={this.onClearClick} className='btn btn-dark btn-lg w-100'>Clear</button>
                    </div>
                </div>
                <div className='col-md-12 mt-5' style={{ marginBottom: 20 }}>
                    <Link to="/addperson">
                        <button className='btn btn-success w-100 btn-lg'>Add</button>
                    </Link>
                </div>
                <table className='table table-hover table-bordered table-striped'>
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Age</th>
                            <th>Car Count</th>
                            <th>Add Car</th>
                            <th>Delete Cars</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.isLoading && (
                            <tr>
                                <td colSpan='6' className='text-center py-5'>
                                    <div className='d-flex flex-column align-items-center justify-content-center gap-3'>
                                        <Spinner
                                            bootstrapClassName='text-primary'
                                            style={{ width: '4rem', height: '4rem' }}
                                        />
                                        <span className='fs-4 fw-semibold text-primary'>
                                            Loading...
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        )}
                        {!this.state.isLoading &&
                            this.state.people.filter
                                (p => p.firstName.toLowerCase().includes(searchText.toLowerCase()) ||
                                    p.lastName.toLowerCase().includes(searchText.toLowerCase())).map(p => <PersonRow
                                        key={p.id}
                                        person={p}
                                        cars={p.Cars}
                                    />)}
                    </tbody>
                </table>
            </div>
        );
    }
};

export default Home;