import React from 'react'

const AddRegistration = () => {
  return (
        <div>
            <h2>AddRegistration</h2>
            <div className="container">
                <div className="class">
                    <div className="row">
                        <div className="col-12">
                            <div className="row">
                                <div className="col-12 mb-2">
                                    <label className="form-label">Registration Number</label>
                                    <input type="number" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Aadhar</label>
                                    <input type="number" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Phone</label>
                                    <input type="tel" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">SSLC Mark</label>
                                    <input type="number" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Degree Mark</label>
                                    <input type="number" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">UG Name and Mark</label>
                                    <input type="text" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">PG Name and Mark</label>
                                    <input type="text" className="form-control" />
                                </div>
                                <div className="col-12 mb-2">
                                    <label className="form-label">Department</label>
                                    <select className="form-select">
                                        <option value="">Computer</option>
                                        <option value="">Commerce</option>
                                        <option value="">Hotel Management</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <button className="btn btn-primary">Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default AddRegistration