import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      clicks: 0,
    };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({ clicks: this.state.clicks + 1 });
  }

  render() {
    const { name, role } = this.props;

    return (
      <div className="legacy-badge">
        <h3>{name}</h3>
        <p>{role}</p>
        <button onClick={this.handleClick}>
          Clicked {this.state.clicks} times
        </button>
      </div>
    );
  }
}

LegacyBadge.defaultProps = {
  name: 'Serge Angelo B. Oliquiano',
  role: 'MOBPROG-IT252 Student',
};

export default LegacyBadge;
