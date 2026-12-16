// Traçados dos personagens. As classes mexe, olho, cab, gota etc. são animadas em app/movimento.css.
type Props = { className?: string };

export function Curioso({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M50 146V166H42M70 146V166H78"
      />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M40 120L24 132L32 146M80 120L94 134"
      />
      <path className="corpo" d="M38 110H74L82 118V150H38Z" />
      <path className="claro" d="M48 124H62V131H48Z" />
      <g className="mexe">
        <path className="corpo" d="M55 78H65V124H55Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M46 36L36 14"
        />
        <path className="claro" d="M29 4H41V16H29Z" />
        <path className="corpo" d="M26 34H70L86 50V84H26Z" />
        <circle className="corpo" cx="66" cy="58" r="34" />
        <circle className="claro" cx="66" cy="58" r="26" />
        <g className="olho">
          <circle className="corpo" cx="74" cy="60" r="13" />
          <circle className="claro" cx="79" cy="55" r="4.5" />
        </g>
      </g>
    </svg>
  );
}

export function Rabugento({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M42 148V166H34M78 148V166H86"
      />
      <path className="corpo" d="M22 114H98V152H22Z" />
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="7"
        d="M24 123L40 125L82 141M96 123L80 125L38 141"
      />
      <g className="mexe">
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M58 60V44H78"
        />
        <path className="claro" d="M74 38H86V50H74Z" />
        <path className="corpo" d="M8 58H98L112 72V110H8Z" />
        <path className="claro" d="M22 70L52 84V94H22ZM98 70L68 84V94H98Z" />
        <g className="olho">
          <path className="corpo" d="M33 78H43V94H33ZM77 78H87V94H77Z" />
        </g>
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="5"
          d="M46 105L52 101H68L74 105"
        />
      </g>
    </svg>
  );
}

export function Animado({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <g className="mexe">
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M48 146V166H40M72 146V166H80"
        />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M38 116L16 102V80M82 116L104 102V80"
        />
        <path className="claro" d="M9 70H23V82H9ZM97 70H111V82H97Z" />
        <path className="corpo" d="M34 106H86L78 150H42Z" />
        <path className="claro" d="M60 116L68 124L60 132L52 124Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="5"
          d="M42 48L34 40L46 34L36 26L42 18M78 48L86 40L74 34L84 26L78 18"
        />
        <circle className="claro" cx="42" cy="14" r="7" />
        <circle className="claro" cx="78" cy="14" r="7" />
        <path className="corpo" d="M22 46H84L98 60V102H22Z" />
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="6"
          d="M34 68Q43 54 52 68M68 68Q77 54 86 68"
        />
        <path className="claro" d="M34 76H86Q84 96 60 96Q36 96 34 76Z" />
        <path
          className="destaque"
          d="M48 94Q60 82 72 94Q66 96 60 96Q54 96 48 94Z"
        />
      </g>
    </svg>
  );
}

export function Sonolento({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M48 146V166H40M70 146V166H78"
      />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M40 122L26 138V148M80 120L92 134H98"
      />
      <path className="corpo" d="M38 108H74L82 116V150H38Z" />
      <path className="claro" d="M94 122H112V142H94Z" />
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="4"
        d="M112 127H118V136H112"
      />
      <g className="fumo">
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="4"
          d="M99 116Q94 110 99 105T99 94M108 116Q103 110 108 105T108 94"
        />
      </g>
      <g className="mexe cab">
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="6"
          d="M50 56Q50 34 30 38Q18 41 18 54"
        />
        <circle className="claro" cx="18" cy="59" r="7" />
        <path className="corpo" d="M22 54H74L88 68V106H22Z" />
        <path
          className="claro"
          d="M30 78H50A10 10 0 0 1 30 78ZM60 78H80A10 10 0 0 1 60 78Z"
        />
        <path
          className="corpo"
          d="M36 78H46A5 5 0 0 1 36 78ZM66 78H76A5 5 0 0 1 66 78Z"
        />
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="4"
          d="M28 77H52M58 77H82"
        />
        <ellipse className="claro" cx="55" cy="97" rx="5" ry="4" />
      </g>
    </svg>
  );
}

export function Ansioso({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <g className="mexe">
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M54 148L46 166H36M66 148L74 166H84"
        />
        <path className="corpo" d="M46 112H74V150H46Z" />
        <path className="claro" d="M54 120H66V126H54ZM54 131H66V137H54Z" />
        <path className="corpo" d="M28 48H80L92 60V108H28Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M48 124L16 126L22 102M72 124L104 126L98 102"
        />
        <path className="claro" d="M16 90H28V103H16ZM92 90H104V103H92Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="6"
          d="M58 50L50 34H66L58 16"
        />
        <path className="claro" d="M52 4H64V16H52Z" />
        <circle className="corpo" cx="38" cy="68" r="24" />
        <circle className="corpo" cx="82" cy="68" r="24" />
        <circle className="claro" cx="38" cy="68" r="18" />
        <circle className="claro" cx="82" cy="68" r="18" />
        <g className="olho">
          <circle className="corpo" cx="41" cy="69" r="5" />
          <circle className="corpo" cx="79" cy="69" r="5" />
        </g>
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="4"
          d="M42 101L48 96L54 101L60 96L66 101L72 96L78 101"
        />
      </g>
      <path className="claro gota" d="M108 34L114 46A7 7 0 1 1 102 46Z" />
    </svg>
  );
}

export function Maestro({ className = "" }: Props) {
  return (
    <svg
      viewBox="14 0 180 190"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="8"
        d="M76 168V184H66M98 168V184H108M62 114L38 108L30 84"
      />
      <path className="destaque" d="M22 72H36V86H22Z" />
      <path className="claro" d="M58 102H112L120 178L100 164H74L54 178Z" />
      <path className="corpo" d="M85 116L76 108V126ZM85 116L94 108V126Z" />
      <path className="corpo" d="M82 134H88V140H82ZM82 147H88V153H82Z" />
      <g className="cabeca-maestro">
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="7"
          d="M62 42Q54 20 70 18M80 42Q72 12 94 14M98 42Q96 22 114 24"
        />
        <path className="claro" d="M50 40H106L122 56V98H50Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="5"
          d="M60 64Q68 56 76 64M92 64Q100 56 108 64"
        />
        <path
          className="corpo"
          d="M84 78Q74 70 66 78Q60 84 54 78Q56 92 70 90Q80 88 84 82Q88 88 98 90Q112 92 116 78Q110 84 102 78Q94 70 84 78Z"
        />
      </g>
      <g className="batuta">
        <path
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="8"
          d="M108 114L134 106"
        />
        <path className="destaque" d="M130 97H144V111H130Z" />
        <path
          fill="none"
          stroke="var(--color-verde)"
          strokeWidth="5"
          d="M137 104L186 82"
        />
      </g>
    </svg>
  );
}

export function Leitor({ className = "" }: Props) {
  return (
    <svg
      viewBox="10 0 118 130"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path className="corpo" d="M34 78H92L104 90V130H34Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="6"
        d="M54 22V8"
      />
      <path className="destaque" d="M48 0H60V12H48Z" />
      <path className="corpo" d="M28 20H94L110 36V74H28Z" />
      <circle className="claro" cx="52" cy="46" r="16" />
      <circle className="claro" cx="86" cy="46" r="16" />
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="4"
        d="M66 44H72M36 44H28M102 44H110"
      />
      <g className="pupilas">
        <circle className="corpo" cx="50" cy="51" r="7" />
        <circle className="corpo" cx="84" cy="51" r="7" />
      </g>
      <path
        fill="var(--color-papel)"
        stroke="var(--color-tinta)"
        strokeWidth="5"
        d="M26 84H98L112 98V128H26Z"
      />
      <path className="corpo" d="M38 94H76V99H38ZM38 114H90V119H38Z" />
      <path className="destaque" d="M38 103H100V110H38Z" />
      <path className="corpo" d="M18 102H32V114H18ZM106 102H120V114H106Z" />
    </svg>
  );
}

export function Escriba({ className = "" }: Props) {
  return (
    <svg
      viewBox="14 0 122 148"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M46 128V142H38M72 128V142H80"
      />
      <path
        fill="var(--color-papel)"
        stroke="var(--color-tinta)"
        strokeWidth="5"
        d="M34 84H76L88 96V130H34Z"
      />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="4"
        d="M60 86V128"
      />
      <path className="corpo" d="M66 106H78V111H66Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="6"
        d="M56 24V10"
      />
      <path className="destaque" d="M50 2H62V14H50Z" />
      <path className="corpo" d="M24 22H82L96 36V78H24Z" />
      <path className="claro" d="M34 42H54V60H34ZM62 42H82V60H62Z" />
      <g className="pupilas">
        <path className="corpo" d="M42 50H51V60H42ZM70 50H79V60H70Z" />
      </g>
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="4"
        d="M50 69H66"
      />
      <path
        fill="var(--color-papel)"
        stroke="var(--color-tinta)"
        strokeWidth="5"
        d="M88 92H120L130 102V138H88Z"
      />
      <path className="corpo" d="M96 104H114V108H96Z" />
      <path className="destaque" d="M96 114H122V119H96Z" />
      <path className="corpo" d="M96 125H110V129H96Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M36 96L22 108L40 118"
      />
      <g className="lapis">
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M80 98L98 88"
        />
        <path className="corpo" d="M92 80H104V92H92Z" />
        <path className="destaque" d="M98 70L107 64L119 96L114 106L106 101Z" />
        <path className="corpo" d="M111 98L119 96L114 106Z" />
      </g>
    </svg>
  );
}

export function Entregador({ className = "" }: Props) {
  return (
    <svg
      viewBox="4 0 124 122"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <g className="quica">
        <path className="destaque" d="M8 34H40L48 42V70H8Z" />
        <path className="corpo" d="M18 44H38V49H18Z" />
        <path className="corpo" d="M44 48H74L80 56V84H44Z" />
        <path
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="7"
          d="M68 62L90 68L102 58"
        />
        <path className="corpo" d="M44 80H72V94H62V104H48V94H44Z" />
        <path className="corpo" d="M42 10H76L92 26V46H42Z" />
        <path className="destaque" d="M38 4H74L88 18H38Z" />
        <path className="claro" d="M62 24H92V38H62Z" />
        <g className="olho">
          <path className="corpo" d="M80 26H87V36H80ZM68 26H75V36H68Z" />
        </g>
        <path
          className="corpo"
          d="M14 88H48L58 100H92L104 64H96V54H110L114 70L106 108H30Q14 106 14 88Z"
        />
        <path className="claro" d="M106 66H116V74H106Z" />
      </g>
      <circle className="corpo" cx="34" cy="106" r="14" />
      <circle className="claro" cx="34" cy="106" r="5" />
      <circle className="corpo" cx="110" cy="106" r="14" />
      <circle className="claro" cx="110" cy="106" r="5" />
    </svg>
  );
}

export function Ouvinte({ className = "" }: Props) {
  return (
    <svg
      viewBox="8 4 104 146"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M48 124V146H40M74 124V146H82"
      />
      <path className="corpo" d="M36 88H78L88 98V128H36Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M22 50V24Q22 10 36 10H84Q98 10 98 24V50"
      />
      <path className="corpo" d="M30 22H78L90 34V82H30Z" />
      <path className="claro" d="M12 42H28V66H12ZM92 42H108V66H92Z" />
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="5"
        d="M38 48Q46 38 54 48M64 48Q72 38 80 48"
      />
      <path className="claro" d="M50 62H70V70H50Z" />
      <g className="ondas">
        <path className="claro" d="M46 104H52V116H46Z" />
        <path className="claro" d="M57 98H63V122H57Z" />
        <path className="claro" d="M68 102H74V118H68Z" />
      </g>
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="7"
        d="M38 98L22 112V122M86 100L102 112"
      />
    </svg>
  );
}

export function Saude({ className = "" }: Props) {
  return (
    <svg
      viewBox="14 8 112 142"
      aria-hidden="true"
      className={`robo ${className}`}
    >
      <path
        fill="none"
        stroke="var(--color-papel)"
        strokeWidth="7"
        d="M48 124V144H40M72 124V144H80M38 98L22 110V122M84 100L98 110"
      />
      <path className="claro" d="M36 88H76L86 98V128H36Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="4"
        d="M48 88V102Q48 110 56 110Q64 110 64 102V88"
      />
      <circle className="destaque" cx="56" cy="114" r="6" />
      <path className="claro" d="M28 38H80L94 52V82H28Z" />
      <path className="claro" d="M36 14H76L82 36H30Z" />
      <path className="destaque" d="M52 15H60V21H66V29H60V35H52V29H46V21H52Z" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="4"
        d="M28 38H88"
      />
      <circle className="corpo" cx="46" cy="58" r="6" />
      <circle className="corpo" cx="74" cy="58" r="6" />
      <path
        fill="none"
        stroke="var(--color-tinta)"
        strokeWidth="4"
        d="M50 70Q60 78 70 70"
      />
      <g className="barras">
        <path className="destaque" d="M94 110H101V122H94Z" />
        <path className="destaque" d="M104 100H111V122H104Z" />
        <path className="destaque" d="M114 88H121V122H114Z" />
      </g>
    </svg>
  );
}
