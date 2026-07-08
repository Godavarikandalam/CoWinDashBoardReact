// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByAge from '../VaccinationByAge'
import VaccinationByGender from '../VaccinationByGender'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'LOADING',
  failure: 'FAILURE',
}
class CowinDashboard extends Component {
  state = {responseStatus: apiStatus.initial, cowinData: []}

  componentDidMount() {
    this.getCowinData()
  }

  getCowinData = async () => {
    this.setState({responseStatus: apiStatus.loading})
    const response = await fetch('https://apis.ccbp.in/covid-vaccination-data')
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = {
        last7DaysVaccination: data.last_7_days_vaccination.map(eachItem => ({
          vaccineDate: eachItem.vaccine_date,
          dose1: eachItem.dose_1,
          dose2: eachItem.dose_2,
        })),
        vaccinationByAge: data.vaccination_by_age.map(each => ({
          age: each.age,
          count: each.count,
        })),
        vaccinationByGender: data.vaccination_by_gender.map(each => ({
          count: each.count,
          gender: each.gender,
        })),
      }
      console.log(updatedData)
      this.setState({cowinData: updatedData, responseStatus: apiStatus.success})
    } else {
      this.setState({responseStatus: apiStatus.failure})
    }
  }

  renderLoading = () => (
    <div className="loading-container">
      <div data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
      </div>
    </div>
  )

  renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-text">Something went wrong</h1>
    </div>
  )

  renderSuccess = () => {
    const {cowinData} = this.state
    const {
      last7DaysVaccination,
      vaccinationByAge,
      vaccinationByGender,
    } = cowinData
    return (
      <div className="success-container">
        <VaccinationCoverage vcDetails={last7DaysVaccination} />
        <VaccinationByGender vgDetails={vaccinationByGender} />
        <VaccinationByAge vaDetails={vaccinationByAge} />
      </div>
    )
  }

  render() {
    const {responseStatus} = this.state
    return (
      <div className="app-container">
        <div className="name-logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
            alt="website logo"
            className="logo-img"
          />
          <h1 className="logo-name">Co-WIN</h1>
        </div>
        <h1>CoWIN Vaccination in India</h1>
        {(() => {
          switch (responseStatus) {
            case apiStatus.success:
              return this.renderSuccess()
            case apiStatus.failure:
              return this.renderFailure()
            case apiStatus.loading:
              return this.renderLoading()
            default:
              return null
          }
        })()}
      </div>
    )
  }
}

export default CowinDashboard
