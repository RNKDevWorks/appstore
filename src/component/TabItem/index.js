import './index.css'

const TabItem = props => {
  const {tabItemDetails, isActive, changeActiveTab} = props
  const {displayText, tabId} = tabItemDetails

  const tabClicked = () => {
    changeActiveTab(tabId)
  }

  const activeClassName = isActive ? 'active-tab' : ''

  return (
    <li className="tab-item">
      <button
        type="button"
        className={`tab-btn ${activeClassName}`}
        onClick={tabClicked}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
