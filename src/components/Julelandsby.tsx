/**
 * Cosy Christmas village in a paper-cut / wooden candle-arch style (houses, fir trees, lit windows).
 * Sits in the empty space between the logo and the menu during the Christmas season. Colours: "Julelandsby" in globals.css.
 */
export function Julelandsby({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 72"
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
      aria-hidden="true"
      className={`julelandsby ${className}`}
    >
      <path
        className="jl-ground"
        d="M0 66q20 -3 40 0q25 -4 50 0q30 -3 60 0q25 -4 50 0q30 -3 60 0q20 -3 40 0V72H0Z"
      />
      <path
        className="jl-house"
        d="M10.0 26.0L12.8 35.2L11.2 33.7L15.5 44.4L12.5 42.9L18.2 53.6L13.7 52.1L21.0 62.8L12.0 62.8V66H8.0V62.8L-1.0 62.8L6.3 52.1L1.8 53.6L7.5 42.9L4.5 44.4L8.8 33.7L7.2 35.2ZM24.0 38.0L25.9 44.4L24.9 42.9L27.9 50.9L25.7 49.4L29.8 57.3L26.6 55.8L31.7 63.8L26.0 63.8V66H22.0V63.8L16.3 63.8L21.4 55.8L18.2 57.3L22.3 49.4L20.1 50.9L23.1 42.9L22.1 44.4ZM36 66V46H34L51.0 34L68 46H66V66ZM57.6 39.7V31.7h5V42.7ZM76.0 32.0L78.3 39.8L77.1 38.3L80.7 47.6L78.1 46.1L83.0 55.5L79.2 54.0L85.3 63.3L78.0 63.3V66H74.0V63.3L66.7 63.3L72.8 54.0L69.0 55.5L73.9 46.1L71.3 47.6L74.9 38.3L73.7 39.8ZM104 66V44H102L121.0 32L140 44H138V66ZM97.0 24.0L99.9 33.7L98.3 32.2L102.8 43.3L99.6 41.8L105.7 53.0L100.9 51.5L108.5 62.6L99.0 62.6V66H95.0V62.6L85.5 62.6L93.1 51.5L88.3 53.0L94.4 41.8L91.2 43.3L95.7 32.2L94.1 33.7ZM128.5 39.2V30.2h5V42.7ZM152.0 22.0L155.0 32.1L153.4 30.6L158.1 42.2L154.7 40.7L161.1 52.4L156.1 50.9L164.1 62.5L154.0 62.5V66H150.0V62.5L139.9 62.5L147.9 50.9L142.9 52.4L149.3 40.7L145.9 42.2L150.6 30.6L149.0 32.1ZM166.0 36.0L168.1 42.9L166.9 41.4L170.1 49.8L167.9 48.3L172.2 56.7L168.8 55.2L174.2 63.6L168.0 63.6V66H164.0V63.6L157.8 63.6L163.2 55.2L159.8 56.7L164.1 48.3L161.9 49.8L165.1 41.4L163.9 42.9ZM180 66V44H178L200.0 30L222 44H220V66ZM208.8 36.6V28.6h5V39.6ZM232.0 34.0L234.2 41.4L233.0 39.9L236.4 48.7L234.0 47.2L238.6 56.1L235.0 54.6L240.8 63.4L234.0 63.4V66H230.0V63.4L223.2 63.4L229.0 54.6L225.4 56.1L230.0 47.2L227.6 48.7L231.0 39.9L229.8 41.4ZM246 66V48H244L261.0 37L278 48H276V66ZM267.6 42.3V34.3h5V45.3ZM286.0 28.0L288.6 36.7L287.2 35.2L291.2 45.5L288.4 44.0L293.8 54.2L289.5 52.7L296.4 63.0L288.0 63.0V66H284.0V63.0L275.6 63.0L282.5 52.7L278.2 54.2L283.6 44.0L280.8 45.5L284.8 35.2L283.4 36.7Z"
      />
      <rect
        x="41.0"
        y="50.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="49.0"
        y="57.0"
        width="4"
        height="9"
        rx="0.6"
        className="jl-door"
      />
      <rect
        x="56.0"
        y="50.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="49.0"
        y="39.4"
        width="4"
        height="4"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="109"
        y="50"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win jl-flicker"
      />
      <rect x="119" y="57" width="4" height="9" rx="0.6" className="jl-door" />
      <rect x="128" y="50" width="5" height="6" rx="0.6" className="jl-win" />
      <rect x="119" y="37" width="4" height="4" rx="0.6" className="jl-win" />
      <rect
        x="187.5"
        y="48.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win jl-flicker"
      />
      <rect
        x="198.0"
        y="57.0"
        width="4"
        height="9"
        rx="0.6"
        className="jl-door"
      />
      <rect
        x="207.5"
        y="48.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="198.0"
        y="36.3"
        width="4"
        height="4"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="251.0"
        y="52.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win jl-flicker"
      />
      <rect
        x="259.0"
        y="57.0"
        width="4"
        height="9"
        rx="0.6"
        className="jl-door"
      />
      <rect
        x="266.0"
        y="52.0"
        width="5"
        height="6"
        rx="0.6"
        className="jl-win"
      />
      <rect
        x="259.0"
        y="42.0"
        width="4"
        height="4"
        rx="0.6"
        className="jl-win"
      />
      <circle cx="73.5" cy="22.7" r="0.9" className="jl-flake" />
      <circle cx="180.3" cy="25.8" r="0.6" className="jl-flake" />
      <circle cx="7.8" cy="33.8" r="0.8" className="jl-flake" />
      <circle cx="72.4" cy="39.8" r="0.9" className="jl-flake" />
      <circle cx="248.2" cy="20.1" r="1.0" className="jl-flake" />
      <circle cx="48.0" cy="26.1" r="1.2" className="jl-flake" />
      <circle cx="156.8" cy="30.2" r="1.1" className="jl-flake" />
      <circle cx="22.7" cy="30.8" r="1.0" className="jl-flake" />
      <circle cx="92.0" cy="3.2" r="1.2" className="jl-flake" />
      <circle cx="142.0" cy="29.3" r="1.2" className="jl-flake" />
      <circle cx="212.5" cy="37.0" r="0.9" className="jl-flake" />
      <circle cx="237.9" cy="18.9" r="1.3" className="jl-flake" />
      <circle cx="260.6" cy="5.7" r="0.7" className="jl-flake" />
      <circle cx="67.4" cy="38.7" r="0.9" className="jl-flake" />
      <circle cx="187.0" cy="13.4" r="1.0" className="jl-flake" />
      <circle cx="116.7" cy="15.3" r="1.0" className="jl-flake" />
      <circle cx="174.6" cy="36.4" r="1.1" className="jl-flake" />
      <circle cx="275.3" cy="34.5" r="1.3" className="jl-flake" />
      <circle cx="200.0" cy="8.2" r="1.2" className="jl-flake" />
      <circle cx="285.7" cy="36.4" r="1.0" className="jl-flake" />
      <circle cx="212.4" cy="10.0" r="1.2" className="jl-flake" />
      <circle cx="171.5" cy="12.8" r="0.6" className="jl-flake" />
      <circle cx="253.4" cy="39.6" r="0.7" className="jl-flake" />
      <circle cx="237.8" cy="17.6" r="0.7" className="jl-flake" />
      <circle cx="89.8" cy="31.2" r="1.2" className="jl-flake" />
      <circle cx="16.9" cy="25.4" r="0.6" className="jl-flake" />
    </svg>
  );
}
