import { Link } from "react-router-dom";

export default function PersonRow({ person }) {
    const { id, firstName, lastName, age } = person;

    return (
        <tr>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{age}</td>
            <td>{person.cars?.length ?? 0}</td>
            <td>
                <Link to={`/addcar/${id}`}>
                    <button className='btn btn-primary'>Add Car</button>
                </Link>
            </td>
            <td>
                <Link to={`/deletecars/${id}`}>
                    <button className='btn btn-danger'>Delete Cars</button>
                </Link>
            </td>
        </tr>
    );
}