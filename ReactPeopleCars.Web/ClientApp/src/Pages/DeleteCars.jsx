import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import CarRow from '../components/CarRow';
import Spinner from '../components/Spinner';
import axios from 'axios';
import withRouter from '../components/withRouter';
import { Link } from "react-router-dom";

class DeleteCars extends React.Component {

    state = {
        searchText: '',
        cars: {
            make: '',
            model: '',
            year: ''
        },
        isLoading: true
    }

    componentDidMount = () => {
        this.refreshCars();
    }

    refreshCars = async () => {
        //this.setState({ isLoading: true });
        let { data } = await axios.get(`/api/cars/getcars?id=${this.props.params.id}`);
        this.setState({ cars: data, isLoading: false });
    }

    onSearchTextChange = (e) => {
        this.setState({ searchText: e.target.value, });
    }

    onClearClick = () => {
        this.setState({ searchText: '' });
    }

    onDeleteClick = async () => {
        await axios.post(`/api/cars/deletecars`, { id: this.props.params.id });
        this.props.navigate('/');
    }

    render() {
        const { searchText } = this.state;

        return (
            <div className='container' style={{ marginTop: 80 }}>
                <div className='row'>
                    <div className='col-md-10'>
                        <input onChange={this.onSearchTextChange} value={this.state.searchText} type='text' className='form-control form-control-lg' placeholder='Search Cars' />
                    </div>
                    <div className='col-md-2'>
                        <button onClick={this.onClearClick} className='btn btn-dark btn-lg w-100'>Clear</button>
                    </div>
                </div>

                <table className='mt-5 table table-hover table-bordered table-striped'>
                    <thead>
                        <tr>
                            <th>Make</th>
                            <th>Model</th>
                            <th>Year</th>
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
                            this.state.cars.filter
                                (c => c.make.toLowerCase().includes(searchText.toLowerCase()) ||
                                    c.model.toLowerCase().includes(searchText.toLowerCase()))
                                .map(c => <CarRow
                                    key={c.id}
                                    car={c}
                                />)}
                    </tbody>
                </table>
                <div className='row'>
                    <div className='col-md-12'>
                        <h3>Are you sure you want to delete all of these cars?</h3>
                    </div>
                    <div className="col-md-6" style={{ marginTop: 20 }}>
                        <Link to="/" style={{ textDecoration: 'none' }}>
                            <button className="btn btn-primary btn-lg w-100">No</button>
                        </Link>
                    </div>
                    <div className="col-md-6" style={{ marginTop: 20 }}>
                        <button
                            onClick={this.onDeleteClick}
                            className="btn btn-danger btn-lg w-100"
                        >Yes</button>
                    </div>
                </div>
            </div>
        );
    }
};

export default withRouter(DeleteCars);