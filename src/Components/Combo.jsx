import { useEffect } from "react"
import { useState } from "react"
import { getData } from "../Codes"
import { DropDown } from "./Controls"

const Combo = ({ sql, name, val, setVal }) => {
    const [xog, setXog] = useState([])
    useEffect(() => {
        getData("http://localhost:5000/table", sql, setXog)
    }, [])
    return (
        <DropDown data={xog} nam={name} val={val} setVal={setVal} />
    )
}

export default Combo