
import Grid from "./Grid";
import React, { useEffect, useState } from "react";

export default function Game({ ws, joueurs }) {
    return(
        <><Grid ws={ws} /><ul>
            {joueurs.map((j) => (
                <li key={j.id}>{j.pseudo}</li>
            ))}
        </ul></>
    );
};