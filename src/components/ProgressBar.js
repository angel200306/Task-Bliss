import React from "react";

const ProgressBar = ({ percent }) => {
    return (
        <div className="progress-wrap">
            <div
                className="progress-fill"
                style={{ width: `${percent}%` }}
            >
                <span>{percent}%</span>
            </div>
        </div>
    );
};

export default ProgressBar;