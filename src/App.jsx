import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./style.css";

function App() {
	const [count, setCount] = useState(0);
	const [message, setMessage] = useState(null);

	return (
		<>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					const formData = new FormData(e.target);
					const data = Object.fromEntries(formData);
					const { name, birthDate, gender } = data;

					const age =
						new Date().getFullYear() - new Date(birthDate).getFullYear();

					if (age >= 20 && gender === "erkek") {
						setMessage("Askerlik yükümlülüğünüz bulunmaktadır.");
					} else if (age < 20 && gender === "erkek") {
						setMessage(
							`Askerlik yaşınız gelmemiş. ${
								20 - age
							} yıl sonra askerlik yükümlülüğünüz başlayacaktır.`
						);
					} else {
						setMessage("Askerlik yükümlülüğünüz bulunmamaktadır.");
						return;
					}
				}}
			>
				<h1>Askerlik Durumu Hesaplama</h1>
			<div className="container">
				<input type="text" name="name" placeholder="Adınız soyadınız" />
				<input type="date" name="birthDate" placeholder="Doğum Tarihiniz" />
				<select name="gender" id="">
					<option value="erkek">Erkek</option>
					<option value="kadin">Kadın</option>
				</select>
				<button>Askerlik Hesapla</button>
			</div>
			</form>
			{message && <p className="message">{message}</p>}
		</>
	);
}

export default App;