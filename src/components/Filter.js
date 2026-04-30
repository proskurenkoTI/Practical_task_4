import { useState, useEffect } from "react";

function Filter(props) {
    const [filters, setFilters] = useState({});
    
    useEffect(() => {
        if (props.shouldReset) {
            setFilters({});
        }
    }, [props.shouldReset]);
    
    const updateFilter = (field, value) => {
        const newFilters = { ...filters };
        if (value === "" || (Array.isArray(value) && value[0] === "" && value[1] === "")) {
            delete newFilters[field];
        } else {
            newFilters[field] = value;
        }
        setFilters(newFilters);
    };
    
    const applyFilters = (e) => {
        e.preventDefault();
        
        let result = [...props.fullData];
        
        for (const [field, value] of Object.entries(filters)) {
            if (field === "Название" || field === "Тип двигателя" || field === "Страна производства") {
                result = result.filter(item => 
                    item[field]?.toString().toLowerCase().includes(value.toLowerCase())
                );
            }
            else {
                const [min, max] = value;
                result = result.filter(item => {
                    const val = item[field];
                    if (val === undefined) return false;
                    if (min !== "" && parseFloat(val) < parseFloat(min)) return false;
                    if (max !== "" && parseFloat(val) > parseFloat(max)) return false;
                    return true;
                });
            }
        }
        
        props.onApplyFilters(result);
    };
    
    const handleReset = () => {
        setFilters({});
        props.onResetAll();
    };
    
    return (
        <form onSubmit={applyFilters}>
            <p>
                <label>Название:</label>
                <input type="text" value={filters["Название"] || ""} 
                       onChange={(e) => updateFilter("Название", e.target.value)}/>
            </p>
            <p>
                <label>Тип двигателя:</label>
                <input type="text" value={filters["Тип двигателя"] || ""} 
                       onChange={(e) => updateFilter("Тип двигателя", e.target.value)}/>
            </p>
            <p>
                <label>Объем двигателя (л) от:</label>
                <input type="number" step="any" value={filters["Объем двигателя (л)"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Объем двигателя (л)", [e.target.value, filters["Объем двигателя (л)"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" step="any" value={filters["Объем двигателя (л)"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Объем двигателя (л)", [filters["Объем двигателя (л)"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <label>Мощность (л.с.) от:</label>
                <input type="number" value={filters["Мощность (л.с.)"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Мощность (л.с.)", [e.target.value, filters["Мощность (л.с.)"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" value={filters["Мощность (л.с.)"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Мощность (л.с.)", [filters["Мощность (л.с.)"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <label>Страна производства:</label>
                <input type="text" value={filters["Страна производства"] || ""} 
                       onChange={(e) => updateFilter("Страна производства", e.target.value)}/>
            </p>
            <p>
                <label>Год производства от:</label>
                <input type="number" value={filters["Год производства"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Год производства", [e.target.value, filters["Год производства"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" value={filters["Год производства"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Год производства", [filters["Год производства"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <label>Клиренс (мм) от:</label>
                <input type="number" value={filters["Клиренс (мм)"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Клиренс (мм)", [e.target.value, filters["Клиренс (мм)"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" value={filters["Клиренс (мм)"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Клиренс (мм)", [filters["Клиренс (мм)"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <button type="submit">Фильтровать</button>
                <button type="button" onClick={handleReset}>Очистить фильтр</button>
            </p>
        </form>
    )
}

export default Filter;