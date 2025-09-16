import React from 'react'

const Popup = ({ isOpen, onClose }) => {
	if (!isOpen) return null;

	return (
		<div onClick={onClose}>
			<div onClick={e => e.stopPropagation()}>
			</div>
		</div>
	)
}

export default Popup
