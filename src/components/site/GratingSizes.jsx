import { GRATING_SIZES } from '../../data/gratingSizes';
import '../../styles/grating-sizes.css';

export default function GratingSizes() {
  return (
    <section id="sizes" className="container grating-sizes" aria-labelledby="grating-sizes-title">
      <h2 id="grating-sizes-title">Molded FRP Grating Sizes</h2>
      <p>
        Transpower supplies molded FRP gratings with a 38 x 38 mm mesh, in heights of 25 mm, 30 mm
        and 38 mm. Each full sheet is 3660 x 1220 mm.
      </p>
      <div className="grating-sizes-scroll" tabIndex={0} role="region" aria-labelledby="grating-sizes-title">
        <table>
          <thead>
            <tr>
              <th scope="col">Product code</th>
              <th scope="col">Height</th>
              <th scope="col">Mesh size</th>
              <th scope="col">Rib thickness</th>
              <th scope="col">Open area</th>
              <th scope="col">Sheet size</th>
            </tr>
          </thead>
          <tbody>
            {GRATING_SIZES.map((s) => (
              <tr key={s.code}>
                <th scope="row">{s.code}</th>
                <td>{s.height}</td>
                <td>{s.mesh}</td>
                <td>{s.rib}</td>
                <td>{s.openArea}</td>
                <td>{s.sheet}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
