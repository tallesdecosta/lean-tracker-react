import Button from "../../components/button/Button"
import './Projects.css'

function Projects() {

    return (

        <article className="project-content">

            <section className="projectHeader">
                <h1>Projects</h1>
                <Button text="+ Add Project" type="primary"></Button>
            </section>

            <section className="project-filter-section">
                <div className="project-filter-tab">
                    <button>Ongoing</button>
                    <button>Archived</button>
                </div>

                <div className="project-filter-section">
                    <div className="project-filter-section">
                        <p>Sort by</p>
                        <select>
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                        </select>
                    </div>
                    <div>
                        <div className="search-bar">
                            <p>Search</p>
                            <button>+</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="project-table-wrapper">
                <table>
                    <thead>
                            <tr className="project-table-header">
                                <th className="col-name">Name</th>
                                <th className="col-status">Status</th>
                                <th className="col-summary">Summary</th>
                                <th className="col-progress">Progress</th>
                                <th className="col-actions">    </th>
                            </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div className="double-td-wrapper">
                                    <h2>Health Services Bidding</h2>
                                    <p>SST Dept.</p>
                                </div>
                            </td>
                            <td>Done</td>
                            <td>
                                <div className="double-td-wrapper">
                                    <h2>Review of health services bidding</h2>
                                    <p>Get at least 25% of cost reduction with new outsourcing partner.</p>
                                </div>
                            </td>
                            <td>
                                <div className="progress-bar-wrapper">
                                    <div className="progress-bar-fill"></div>
                                    <div className="progress-bar-icon">✓</div>
                                </div>
                            </td>
                            <td className="project-actions-wrapper">
                                <Button text="View" type="primary"></Button>
                                <Button text="Edit" type="primary"></Button>
                                <Button text="Delete" type="primary"></Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </article>

    )

}

export default Projects