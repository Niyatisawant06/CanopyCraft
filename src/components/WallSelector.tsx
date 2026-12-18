interface WallSelectorProps {
    walls: string;
    onWallsChange: (value: string) => void;
  }
  
  function WallSelector({ walls, onWallsChange }: WallSelectorProps) {
    return (
      <section className="option">
        <h3>05. Side walls</h3>
  
        <select
          className="text-input"
          value={walls}
          onChange={(event) => onWallsChange(event.target.value)}
        >
          <option value="None">None</option>
          <option value="1 Wall">1 Wall</option>
          <option value="2 Walls">2 Walls</option>
          <option value="3 Walls">3 Walls</option>
        </select>
      </section>
    );
  }
  
  export default WallSelector;