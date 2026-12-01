{%- set sizes = {sm: 16, md: 24, lg: 32} -%}
{%- set dimension = sizes[data.size|default('md')] -%}
<svg class="sk-icon sk-icon--{{ data.color|default('inherit') }}" xmlns="http://www.w3.org/2000/svg"
     width="{{ dimension }}" height="{{ dimension }}" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
     focusable="false"{% if data.label is defined %} role="img" aria-label="{{ data.label }}"{% else %} aria-hidden="true"{% endif %}>
    {%- if data.name == 'arrow-right' -%}
        <path d="M4 12h15m-6-6 6 6-6 6"/>
    {%- elseif data.name == 'check' -%}
        <path d="m5 12 4 4L19 6"/>
    {%- elseif data.name == 'close' -%}
        <path d="m6 6 12 12M18 6 6 18"/>
    {%- elseif data.name == 'menu' -%}
        <path d="M4 6h16M4 12h16M4 18h16"/>
    {%- elseif data.name == 'plus' -%}
        <path d="M12 5v14M5 12h14"/>
    {%- elseif data.name == 'search' -%}
        <circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>
    {%- endif -%}
</svg>
