// Presets added to the MilkDrop planes on top of the butterchurn-presets pack.
// Each one is Butterchurn JSON, keyed by "author - title". To add another, add another entry.
window.ndExtraPresets = Object.assign(window.ndExtraPresets || {}, {
  // From https://github.com/pelsmith3377/trips-and-milks (its .trip version is marked CC0). The shaders are ported from HLSL to GLSL by hand,
  // because milkdrop-preset-converter 0.1.2 turns some of this preset's additions into && and it won't compile.
  "esapism - prismatic kifs bloom": {
    "baseVals": {
      "rating": 5,
      "gammaadj": 1,
      "decay": 1,
      "echo_zoom": 1,
      "wave_brighten": 0,
      "wrap": 0,
      "wave_a": 0,
      "warp": 0,
      "wave_r": 0,
      "wave_g": 0,
      "wave_b": 0,
      "ob_size": 0,
      "ib_size": 0,
      "ib_r": 0,
      "ib_g": 0,
      "ib_b": 0,
      "mv_x": 0,
      "mv_y": 0,
      "mv_l": 0,
      "mv_r": 0,
      "mv_g": 0,
      "mv_b": 0,
      "mv_a": 0
    },
    "shapes": [
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      }
    ],
    "waves": [
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      },
      {
        "baseVals": {
          "enabled": 0
        }
      }
    ],
    "init_eqs_str": "a['q6'] = 0; a['dt'] = 0; a['q1'] = 0; a['q5'] = 0; a['hue'] = 0; a['q4'] = 0; a['spin'] = 0; a['t'] = 0; a['b'] = 0; a['q2'] = 0; a['fold_t'] = 0; a['q3'] = 0; a['m'] = 0; a['q7'] = 0; a['spin']=0; a['hue']=0; a['fold_t']=0;",
    "frame_eqs_str": "a['dt']=Math.min(0.05, Math.max(0.001, div(1.0,Math.max(1.0, a['fps'])))); a['b']=Math.max(0, (a['bass_att']-0.85)); a['m']=Math.max(0, (a['mid_att']-0.85)); a['t']=Math.max(0, (a['treb_att']-0.85)); a['spin']=(a['spin']+(a['dt']*(0.14+(a['m']*0.45)))); a['hue']=(a['hue']+(a['dt']*(0.12+(a['t']*0.25)))); a['fold_t']=(a['fold_t']+(a['dt']*(0.28+(a['b']*0.55)))); a['q1']=(0.985-Math.min(0.045, (a['b']*0.022))); a['q2']=((0.012+(a['m']*0.018))*Math.sin((a['spin']*0.7))); a['q3']=pow(0.88, (a['dt']*60.0)); a['q4']=a['hue']; a['q5']=a['fold_t']; a['q6']=Math.min(2.5, a['bass_att']); a['q7']=Math.min(2.5, a['treb_att']);",
    "pixel_eqs_str": "",
    "warp": "shader_body\n{\n    vec2 centered = uv - 0.5;\n    vec2 aspect_p = centered * aspect.xy;\n    float radius = length(aspect_p);\n\n    // Swirl and zoom feedback lookup\n    float twist = q2 * (1.0 + 1.4 * radius);\n    float cs = cos(twist);\n    float sn = sin(twist);\n    vec2 warped_p = vec2(aspect_p.x * cs - aspect_p.y * sn, aspect_p.x * sn + aspect_p.y * cs) * q1;\n    vec2 base_uv = warped_p * aspect.zw + 0.5;\n\n    // Chromatic RGB trail separation\n    vec2 radial_dir = centered * 0.006 * (0.6 + 0.4 * q6);\n    float r_prev = texture(sampler_main, base_uv + radial_dir).r;\n    float g_prev = texture(sampler_main, base_uv).g;\n    float b_prev = texture(sampler_main, base_uv - radial_dir).b;\n    vec3 trail = vec3(r_prev, g_prev, b_prev) * q3;\n\n    // 6-fold kaleidoscope radial fold\n    float angle = atan(aspect_p.y, aspect_p.x) + q5 * 0.25;\n    float sector = 6.2831853 / 6.0;\n    angle = abs(angle - sector * floor(angle / sector) - sector * 0.5);\n    vec2 p = vec2(cos(angle), sin(angle)) * radius * (2.2 - 0.15 * q6);\n\n    // 5-iteration 2D KIFS / Kali fold\n    float min_trap = 10.0;\n    float glow_sum = 0.0;\n    vec2 offset = vec2(0.58 + 0.14 * sin(q5 * 0.7), 0.42 + 0.14 * cos(q5 * 0.9));\n    float rot_a = 0.35 + 0.2 * sin(q5 * 0.4);\n    float rc = cos(rot_a);\n    float rs = sin(rot_a);\n\n    for (int i = 0; i < 5; i++) {\n        p = abs(p) / max(0.18, dot(p, p)) - offset;\n        p = vec2(p.x * rc - p.y * rs, p.x * rs + p.y * rc);\n        float d = abs(length(p) - 0.45);\n        min_trap = min(min_trap, d);\n        glow_sum += exp(-d * (14.0 - 2.0 * q7));\n    }\n\n    float center_mask = exp(-radius * radius * 3.8);\n    float filament = (glow_sum * 0.18 + exp(-min_trap * 24.0) * 0.65) * center_mask;\n    float audio_boost = 0.65 + 0.45 * q6 + 0.35 * q7;\n\n    vec3 col = 0.52 + 0.48 * cos(6.2831853 * (q4 + min_trap * 1.4 + radius * 0.6 + vec3(0.00, 0.33, 0.67)));\n    vec3 fresh = col * filament * 0.22 * audio_boost;\n\n    ret = trail + fresh;\n}",
    "comp": "shader_body\n{\n    vec3 center = texture(sampler_main, uv).rgb;\n    vec2 o = vec2(0.0045, 0.0045) * aspect.zw;\n\n    // 4-tap diagonal bloom\n    vec3 b1 = texture(sampler_main, uv + vec2( o.x,  o.y)).rgb;\n    vec3 b2 = texture(sampler_main, uv + vec2(-o.x,  o.y)).rgb;\n    vec3 b3 = texture(sampler_main, uv + vec2( o.x, -o.y)).rgb;\n    vec3 b4 = texture(sampler_main, uv + vec2(-o.x, -o.y)).rgb;\n    vec3 halo = (b1 + b2 + b3 + b4) * 0.25;\n\n    vec3 color = (center + halo * 0.35) * 0.85;\n    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));\n    color = mix(vec3(luma, luma, luma), color, 1.18);\n\n    float d = length(uv - 0.5);\n    color *= 1.0 - 0.35 * d * d;\n\n    ret = max(color, vec3(0.0));\n}"
  },
});
